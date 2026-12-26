/* TransferCheck app — 2026-12-25 diagnosis-first redesign.
   Data files (transfer-data.js / course-catalog.js / transfer-stats.js) are
   lazy-loaded on demand; the first screen renders without them.
   Verified badges come only from VERIFIED_REQUIREMENT_OVERRIDES entries that
   were checked against official sources (verified !== false). Everything
   else is shown as "official check needed" — never filled with templates. */
"use strict";

const I18N = {
ko: {
  skip: "본문으로 건너뛰기",
  nav_diagnosis: "무료 진단", nav_explore: "학교·전공 탐색", nav_pricing: "가격", nav_essay: "에세이 안내",
  lang_label: "언어 선택",
  footer_schools: "학교별 편입 요건", footer_terms: "이용약관", footer_privacy: "개인정보처리방침",
  footer_refund: "환불 및 해지 정책", footer_contact: "문의: kimhamin060307@gmail.com",
  footer_note: "TransferCheck은 참고용 도구이며 합격을 보장하지 않습니다. 검증 완료로 표시한 요건은 공식 출처와 대조한 날짜를 함께 보여드리며, 그 외 항목은 공식 확인 필요로 표시합니다. 지원 전에는 반드시 목표 대학 공식 페이지에서 최종 요건을 확인하세요. 모든 대학 이름은 해당 소유자의 상표이며, TransferCheck은 이들 대학과 공식 제휴 관계가 없습니다.",
  home_eyebrow: "미국 대학 편입 선수과목 진단",
  home_h1: "빠진 선수과목 때문에<br><em>지원 자격</em>을 놓치지 않게.",
  home_lead: "목표 대학·전공에 필요한 과목 중 내가 아직 안 들은 게 몇 개인지.",
  home_cta: "무료 진단 시작하기",
  home_trust: "가입 없이 결과 확인 · 목표 대학 최대 3곳 무료<br><b>검증 완료</b> 표시는 공식 출처와 대조한 전공에만 붙습니다",
  home_explore_link: "학교별 요건 먼저 보기", home_pricing_link: "가격 보기", home_resume: "이전 진단 결과 다시 보기",
  home_explore_desc: "진단 전에 학교·전공별 필수 과목과 검증 상태를 살펴보세요",
  home_pricing_desc: "무료 진단 범위와 지원 사이클 패스 구성을 확인하세요",
  home_essay_desc: "유료 기능에 포함될 에세이 전략 안내를 확인하세요",
  home_resume_desc: "이 기기에 저장된 이전 입력과 결과를 불러옵니다",
  ex_label: "진단 결과 예시", ex_school: "UCLA · Mathematics",
  ex_big: "빠진 필수 과목 <b>2개</b>",
  ex_calc3: "Calculus 3 / Multivariable Calculus", ex_linordiff: "Linear Algebra or Differential Equations",
  ex_calc12: "Calculus 1 · 2", ex_cpp: "Introduction to Programming (C++)",
  tag_req_missing: "필수 · 미이수", tag_met: "충족", tag_rec: "권장",
  how_title: "이렇게 동작합니다",
  how1_t: "목표 대학·전공 선택", how1_d: "학교를 고르면 그 학교의 전공만 보여드립니다. 검증 상태도 함께 표시됩니다.",
  how2_t: "들은 과목 체크", how2_d: "목표 전공 요건과 관련된 과목만 추려서 보여드리니, 들은 것만 고르면 됩니다.",
  how3_t: "빠진 과목과 다음 행동 확인", how3_d: "필수·권장·충족을 나눠 보여주고, 공식 출처 링크와 검증 날짜를 함께 제공합니다.",
  verify_explain: "<b>검증 완료</b> 배지는 공식 대학 페이지와 직접 대조한 전공 요건에만 붙고, 출처 링크와 검증 날짜를 함께 보여드립니다. 아직 대조하지 않은 전공은 <b>공식 확인 필요</b>로 표시하며, 없는 요건을 지어내지 않습니다.",
  badge_verified: "검증 완료", badge_needs: "공식 확인 필요",
  verified_majors_exist: "검증 완료 전공 있음",
  back: "뒤로", next: "다음",
  chapter_situation: "내 상황", chapter_target: "목표", chapter_courses: "들은 과목", chapter_review: "결과 보기 전",
  q1_title: "지금 어디서 공부하고 있나요?", q1_sub: "학교 이름은 묻지 않아요. 유형만 고르면 됩니다.",
  from_cc: "미국 커뮤니티칼리지", from_4yr: "미국 4년제 대학", from_kr: "한국 대학", from_other: "그 외",
  q2_title: "어느 대학으로 편입하고 싶나요?",
  q2_sub: "검증 상태는 전공마다 다릅니다. 학교를 고른 뒤 전공 화면에서 확인하세요.",
  school_search_ph: "학교 이름 검색 (예: UCLA, Michigan)",
  school_no_result: "검색 결과가 없습니다. 다른 이름으로 검색해 보세요.",
  loading_data: "학교·전공 데이터를 불러오는 중입니다…",
  data_error: "데이터를 불러오지 못했습니다. 연결을 확인하고 다시 시도해 주세요.",
  retry: "다시 시도",
  q3_title: "목표 전공은 무엇인가요?",
  q3_sub: "{school} 전공만 보여드립니다. 검증 상태를 함께 확인하세요.",
  major_search_ph: "전공 이름 검색 (예: Computer Science)",
  major_no_result: "이 학교에서 검색 결과가 없습니다. 다른 이름으로 검색해 보세요.",
  major_verified_on: "공식 출처 대조 완료 · {date}",
  major_needs: "아직 공식 출처와 대조 전입니다",
  q4_title: "현재 GPA는 어느 구간인가요?",
  gpa_why_q: "왜 묻나요?",
  gpa_why: "빠진 과목 개수와는 별개로, 결과 화면에서 목표 학교 합격자 GPA 구간(공개된 경우)과 비교해 지금 위치를 보여드리기 위해서예요. 정확한 숫자는 필요 없습니다.",
  gpa_none: "아직 없음",
  q5_title: "이미 들은 과목을 골라주세요",
  q5_sub: "{school} {major} 요건과 관련된 과목만 추렸어요. 수강 중인 과목도 포함하세요.",
  chip_required: "필수", chip_recommended: "권장",
  live_none: "고른 과목이 없어요. 하나도 안 들었으면 그대로 다음을 눌러도 됩니다.",
  live_met: "지금까지 <b>필수 요건 {total}개 중 {met}개</b>를 충족했어요. 결과 화면에서 빠진 과목을 확인할 수 있습니다.",
  q5_no_data_title: "이 전공은 아직 요건 데이터가 없습니다",
  q5_no_data_body: "공식 출처와 대조한 과목 목록이 없어서, 들은 과목을 묻지 않고 결과 화면에서 확인 방법만 안내합니다. 없는 요건을 지어내지 않기 위해서입니다.",
  to_review: "입력 확인하기",
  err_pick_one: "하나를 선택해 주세요.", err_pick_school: "목표 대학을 선택해 주세요.", err_pick_major: "목표 전공을 선택해 주세요.",
  review_title: "이대로 진단할까요?", review_sub: "틀린 항목이 있으면 수정해서 다시 계산할 수 있어요.",
  r_from: "현재 학교", r_school: "목표 대학", r_major: "목표 전공", r_gpa: "GPA", r_taken: "들은 과목",
  r_none: "없음", edit: "수정", review_cta: "진단 결과 보기",
  review_trust: "결과는 가입·결제 없이 바로 보여드립니다",
  result_kicker: "{school} · {major} 진단 결과",
  result_missing: "빠진 필수 과목 <span class=\"num\">{n}개</span>",
  result_all_met: "필수 과목은 <span class=\"num zero\">모두 충족</span>했어요",
  result_no_data_big: "아직 요건 데이터가 없는 전공입니다",
  status_need: "지원 전 보완 필요", status_done: "핵심 선수과목 충족", status_nodata: "공식 확인 필요",
  result_limit: "공식 요건과 대조한 결과이며, 입학 심사와는 다릅니다. 합격을 보장하지 않습니다. 필수 과목을 채우는 것이 지원 자격의 기본 조건입니다.",
  result_limit_nodata: "이 전공은 공식 출처와 대조한 요건 목록이 아직 없습니다. 아래 공식 링크에서 직접 확인해 주세요. 합격을 보장하지 않습니다.",
  verify_ok_title: "검증 완료 · {school} {major} 선수과목",
  verify_ok_body: "공식 출처와 대조했습니다. 검증일 {date}. 요건은 바뀔 수 있으니 지원 전 공식 페이지를 한 번 더 확인하세요.",
  verify_warn_title: "공식 확인 필요 · {school} {major}",
  verify_warn_body: "이 전공 요건은 아직 공식 출처와 대조를 마치지 않았습니다. 아래 목록은 참고용이며, 지원 전 학교 공식 페이지에서 반드시 확인하세요.",
  official_source: "공식 출처 보기",
  sec_required: "필수 과목",
  sec_required_sub: "지원 전까지 이수해야 하는 과목입니다. 수강 예정으로 표시하면 남은 개수가 다시 계산됩니다.",
  sec_recommended: "권장 과목",
  sec_recommended_sub: "필수는 아니지만, 들으면 전공 준비도를 보여줄 수 있는 과목입니다.",
  sec_conditions: "그 외 조건",
  sec_conditions_sub: "과목이 아닌 GPA·학점·성적 조건입니다. 빠진 과목 개수에는 포함되지 않습니다.",
  state_missing: "필수 · 미이수", state_met: "충족", state_planned: "수강 예정", state_rec_missing: "권장 · 미이수",
  why_required: "목표 전공 필수 요건", why_recommended: "목표 전공 권장 요건",
  plan_mark: "수강 예정으로 표시", plan_cancel: "예정 취소",
  whatif_none: "빠진 과목 옆의 <b>수강 예정으로 표시</b>를 눌러보세요. 지원 시점까지 남은 필수 과목이 몇 개인지 바로 계산됩니다.",
  whatif_after: "수강 예정 과목을 모두 이수하면 남은 필수 과목은 <b>{n}개</b>가 됩니다.",
  whatif_done_plan: " 지원 전까지 필수 요건을 채울 수 있는 계획이에요.",
  whatif_more_plan: " 나머지는 그다음 학기 계획에 넣어보세요.",
  whatif_all_met: "필수 요건은 채워졌어요. 이제 <b>권장 과목</b>과 GPA, 에세이 준비가 다음 순서입니다.",
  gpa_compare_title: "GPA 위치",
  gpa_compare_body: "내 GPA 구간 {mine} · {school} 합격자 GPA {range} ({source}). 구간 비교일 뿐, 합격 가능성을 뜻하지 않습니다.",
  next_title: "다음 행동",
  next1_t: "다음 학기 수강 신청에 빠진 필수 과목 넣기",
  next1_d: "미적분처럼 순서가 있는 과목은 선수 과목부터 확인하세요. 아래 로드맵에서 학기 배치를 볼 수 있습니다.",
  next2_t: "지금 학교 과목이 목표 대학 요건으로 인정되는지 확인하기",
  next2_d: "캘리포니아 CC라면 ASSIST 연계표, 그 외 학교는 목표 대학 공식 요건 페이지와 대조하세요. 인정 여부는 출신 학교에 따라 다릅니다.",
  next3_t: "지원 마감과 성적 업데이트 일정 캘린더에 넣기",
  next3_d: "학교마다 마감이 다릅니다. 공식 입학 페이지에서 올해 일정을 확인하세요.",
  source_title: "이 숫자는 어디서 왔나요?",
  source_basis: "<b>판정 기준</b> — {school} {major} 공식 요건 목록과 입력하신 이수 과목을 대조했습니다. 과목명 기준 대조이며, 지금 학교 과목이 같은 과목으로 인정되는지는 출신 학교에 따라 다릅니다.",
  source_basis_unverified: "<b>판정 기준</b> — 아직 공식 출처와 대조를 마치지 않은 목록과 입력하신 이수 과목을 대조한 참고용 결과입니다. 과목명 기준 대조이며, 인정 여부는 출신 학교에 따라 다릅니다.",
  source_date: "<b>검증일</b> — {date} 공식 출처와 대조했습니다.",
  pass_kicker: "지원 사이클 패스",
  pass_title: "목표 학교가 늘어나도, 요건이 바뀌어도.",
  pass_body: "진단 무제한, 학기별 코스 로드맵, 학교 비교, 에세이 전략 1개 학교, 마감 알림, 내 목표 전공 검증 업데이트 알림, 신청 과목 체크리스트 PDF까지 한 번에.",
  pass_price: "<b>가격 미확정</b>",
  pass_cta: "가격 자세히 보기",
  act_roadmap: "학기별 로드맵 보기", act_other_school: "다른 학교도 진단하기 (무료 최대 3곳)",
  act_explore_major: "이 학교 전공 요건 더 보기", act_redo_courses: "들은 과목 바꿔서 다시 진단",
  result_saved_note: "결과는 이 기기에만 저장됩니다.",
  free_limit_title: "무료 진단은 목표 3곳까지입니다",
  free_limit_body: "이미 3곳을 진단하셨어요. 유료 기능가 출시되면 무제한으로 진단할 수 있습니다. 지금은 아래에서 출시 알림을 신청할 수 있어요.",
  explore_title: "학교·전공 탐색",
  explore_sub: "학교를 고르면 그 학교의 전공만 보여드립니다. 검증 완료 배지는 공식 출처와 대조한 전공에만 붙습니다.",
  explore_search_ph: "학교 이름 검색",
  explore_empty: "검색 결과가 없습니다. 다른 이름으로 검색해 보세요.",
  explore_verified_sub: "검증 완료 전공 {n}개",
  explore_no_verified_sub: "전공 요건 공식 확인 필요",
  back_schools: "← 학교 목록으로",
  detail_deadline: "가을 학기 지원 마감", detail_rate: "편입 합격률", detail_gpa: "합격자 GPA",
  detail_source: "통계 출처", detail_official_page: "이 학교 요건 페이지 보기",
  detail_diagnose: "이 전공으로 무료 진단하기",
  detail_no_req_data: "이 전공은 공식 출처와 대조한 과목 목록이 아직 없습니다. 없는 요건을 지어내지 않으니, 학교 공식 페이지에서 확인해 주세요.",
  stats_note: "합격률·GPA는 학교가 공개한 통계 기준이며, 전공별 수치는 다를 수 있습니다. 공개되지 않은 항목은 표시하지 않습니다.",
  roadmap_title: "학기별 로드맵",
  roadmap_sub: "{school} {major} 기준, 빠진 필수 과목을 먼저 배치한 예시입니다.",
  semester_n: "{n}학기째",
  roadmap_empty: "빠진 필수 과목이 없습니다. 권장 과목만 남았거나 모두 충족한 상태입니다.",
  roadmap_note: "순서는 일반적인 선수 관계를 기준으로 한 예시입니다. 실제 개설 학기와 선수 과목은 지금 학교 카탈로그에서 확인하세요. 한 학기에 몰아 넣기보다 필수 과목부터 나눠 듣는 편이 안전합니다.",
  roadmap_need_target: "로드맵은 진단 결과에서 만들 수 있습니다. 먼저 무료 진단을 해보세요.",
  pricing_title: "진단은 무료,<br>준비 기간에만 내는 구조로.",
  pricing_sub: "편입 준비는 시즌이 정해져 있습니다. 1년 내내 구독할 필요 없이, 지원 시즌 3개월만 쓰세요.",
  plan_free: "무료 진단", plan_free_amount: "<b>0원</b>",
  free_f1: "목표 학교·전공 최대 3개 진단", free_f2: "빠진 필수·권장 과목 확인",
  free_f3: "검증 완료 표시와 공식 출처 링크", free_f4: "가입·결제 정보 없이 시작",
  plan_season: "지원 사이클 패스", season_badge: "지원 시즌 추천",
  season_amount: "<b>가격 미확정</b>",
  season_f1: "목표 학교·전공 진단 무제한", season_f2: "학기별 코스 로드맵과 학교 비교",
  season_f3: "에세이 전략 1개 학교 포함", season_f4: "지원 마감 알림, 검증 업데이트 알림",
  season_f5: "신청 과목 체크리스트 PDF",
  plan_monthly: "월 구독", monthly_amount: "<b>가격 미확정</b>",
  monthly_f1: "유료 기능와 같은 기능", monthly_f2: "장기 준비생용, 언제든 해지",
  waitlist_cta: "출시 알림 신청하기 (이메일)",
  pricing_note: "유료 기능은 출시 준비 중입니다. 지금은 무료 진단만 이용할 수 있고, 결제는 진행되지 않습니다.<br>합격 보장은 하지 않습니다. 검증 완료로 표시한 정보는 공식 출처와 대조한 날짜를 함께 보여드리며, 요건 변경 시 업데이트 알림을 보냅니다.",
  faq_title: "자주 묻는 질문",
  faq1_q: "ASSIST랑 뭐가 다른가요?",
  faq1_a: "ASSIST는 캘리포니아 CC에서 UC/CSU로 가는 과목 연계표가 중심입니다. TransferCheck는 UC 외 대학까지 포함해 목표 학교·전공별 필수/권장 과목을 한 화면에서 비교하고, 내가 들은 과목 기준으로 빠진 것을 계산해 학기 로드맵까지 만듭니다. 검증된 항목은 공식 출처 링크를 함께 표시하니 원문 대조도 바로 됩니다.",
  faq2_q: "데이터가 틀리면 어떻게 되나요?",
  faq2_a: "검증 완료로 표시한 항목은 공식 출처와 대조한 날짜를 함께 보여줍니다. 표시 내용과 공식 출처가 다르면 문의 이메일로 알려주세요. 재대조 후 수정합니다. \"공식 확인 필요\"로 표시된 항목은 아직 대조 전이니 지원 전 학교 공식 페이지 확인이 필요합니다.",
  faq3_q: "합격을 보장하나요?",
  faq3_a: "보장하지 않습니다. 이 서비스가 하는 일은 빠진 선수과목 때문에 지원 자격을 놓치는 일을 막는 것입니다. 합격 여부는 GPA, 에세이, 전체 지원자 풀 등 여러 요소로 결정됩니다.",
  faq4_q: "무료 진단만으로 충분하지 않나요?",
  faq4_a: "목표가 1~2곳이고 이미 과목 계획을 세웠다면 무료로 충분할 수 있습니다. 유료 기능는 목표 학교가 여러 곳이거나, 학기별 로드맵·마감 알림·요건 변경 알림까지 한 번에 관리하고 싶을 때를 위한 것입니다.",
  essay_title: "에세이 전략 안내",
  essay_sub: "에세이 기능은 유료 기능에 포함되어 출시될 예정입니다. 지금은 무료 진단으로 선수과목부터 확인하세요.",
  essay_status_title: "현재 상태: 출시 준비 중",
  essay_status_body: "아직 에세이 생성·첨삭 기능을 제공하지 않습니다. 동작하지 않는 기능을 동작하는 것처럼 보여드리지 않기 위해, 이 페이지에서는 포함 예정 내용만 안내합니다.",
  essay_included_title: "유료 기능에 포함 예정",
  essay_i1: "목표 학교 1곳 에세이 전략 (주제 선정과 구조 설계)",
  essay_i2: "학교·전공 요건과 연결한 소재 점검",
  essay_i3: "지원 마감 일정과 함께 관리",
  essay_honest: "에세이를 대신 써주는 서비스가 아닙니다. 본인 경험을 본인 문장으로 쓰는 과정을 돕는 구조 설계까지만 제공합니다. 합격 보장은 하지 않습니다.",
  essay_cta_diag: "무료 진단부터 해보기",
  waitlist_subject: "[TransferCheck] 유료 기능 출시 알림 신청",
  waitlist_body: "안녕하세요. 유료 기능 출시 알림을 신청합니다.\n목표 대학/전공: \n지원 예정 시기: "
},
en: {
  skip: "Skip to content",
  nav_diagnosis: "Free check", nav_explore: "Explore schools", nav_pricing: "Pricing", nav_essay: "Essay guide",
  lang_label: "Language",
  footer_schools: "Transfer requirements by school", footer_terms: "Terms of service", footer_privacy: "Privacy policy",
  footer_refund: "Refund & cancellation", footer_contact: "Contact: kimhamin060307@gmail.com",
  footer_note: "TransferCheck is a reference tool and does not guarantee admission. Requirements marked verified were checked against official sources on the date shown; everything else is marked as needing an official check. Always confirm final requirements on the university's official page before applying. All university names are trademarks of their owners; TransferCheck is not affiliated with these universities.",
  home_eyebrow: "U.S. college transfer prerequisite check",
  home_h1: "Don't lose your eligibility<br>over a <em>missing prerequisite</em>.",
  home_lead: "See how many required courses you still need for your target university and major.",
  home_cta: "Start the free check",
  home_trust: "No sign-up needed · up to 3 target schools free<br>The <b>Verified</b> badge only appears on majors checked against official sources",
  home_explore_link: "Browse requirements by school", home_pricing_link: "See pricing", home_resume: "View my last result",
  home_explore_desc: "Look at required courses and verification status by school and major first",
  home_pricing_desc: "See what the free check covers and what the paid features includes",
  home_essay_desc: "See the essay strategy planned for the paid features",
  home_resume_desc: "Load the inputs and result saved on this device",
  ex_label: "Sample result", ex_school: "UCLA · Mathematics",
  ex_big: "<b>2</b> required courses missing",
  ex_calc3: "Calculus 3 / Multivariable Calculus", ex_linordiff: "Linear Algebra or Differential Equations",
  ex_calc12: "Calculus 1 · 2", ex_cpp: "Introduction to Programming (C++)",
  tag_req_missing: "Required · missing", tag_met: "Met", tag_rec: "Recommended",
  how_title: "How it works",
  how1_t: "Pick a target school and major", how1_d: "Choosing a school shows only that school's majors, with each major's verification status.",
  how2_t: "Check the courses you've taken", how2_d: "We only list courses related to your target major's requirements — just tick what you've taken.",
  how3_t: "See what's missing and what's next", how3_d: "Required, recommended, and met courses are separated, with the official source link and verification date.",
  verify_explain: "The <b>Verified</b> badge only appears on major requirements checked directly against official university pages, together with the source link and verification date. Majors not yet checked are marked <b>Official check needed</b> — we never invent requirements.",
  badge_verified: "Verified", badge_needs: "Official check needed",
  verified_majors_exist: "Has verified majors",
  back: "Back", next: "Next",
  chapter_situation: "Your situation", chapter_target: "Target", chapter_courses: "Courses taken", chapter_review: "Before your result",
  q1_title: "Where are you studying now?", q1_sub: "We don't ask for the school name — just the type.",
  from_cc: "U.S. community college", from_4yr: "U.S. four-year university", from_kr: "University in Korea", from_other: "Other",
  q2_title: "Which university do you want to transfer to?",
  q2_sub: "Verification status differs by major. Check it on the major screen after picking a school.",
  school_search_ph: "Search schools (e.g. UCLA, Michigan)",
  school_no_result: "No results. Try a different name.",
  loading_data: "Loading school and major data…",
  data_error: "We couldn't load the data. Check your connection and try again.",
  retry: "Try again",
  q3_title: "What's your target major?",
  q3_sub: "Showing only {school} majors, with verification status.",
  major_search_ph: "Search majors (e.g. Computer Science)",
  major_no_result: "No results at this school. Try a different name.",
  major_verified_on: "Checked against official source · {date}",
  major_needs: "Not yet checked against the official source",
  q4_title: "What's your current GPA range?",
  gpa_why_q: "Why do we ask?",
  gpa_why: "Separate from missing courses, the result compares your range with the admitted-student GPA range when the school publishes one. An exact number isn't needed.",
  gpa_none: "Not yet",
  q5_title: "Which courses have you already taken?",
  q5_sub: "Only courses related to {school} {major} requirements. Include courses in progress.",
  chip_required: "Required", chip_recommended: "Recommended",
  live_none: "Nothing selected yet. If you haven't taken any, just continue.",
  live_met: "So far you've met <b>{met} of {total} required</b> items. Your result shows what's missing.",
  q5_no_data_title: "No requirement data for this major yet",
  q5_no_data_body: "We don't have a course list checked against the official source, so instead of asking about your courses, the result page explains how to verify directly. We won't invent requirements.",
  to_review: "Review my answers",
  err_pick_one: "Please select one option.", err_pick_school: "Please select a target university.", err_pick_major: "Please select a target major.",
  review_title: "Run the check with these answers?", review_sub: "If anything is wrong, edit it and we'll recalculate.",
  r_from: "Current school", r_school: "Target university", r_major: "Target major", r_gpa: "GPA", r_taken: "Courses taken",
  r_none: "None", edit: "Edit", review_cta: "See my result",
  review_trust: "Your result is shown right away — no sign-up or payment",
  result_kicker: "{school} · {major} result",
  result_missing: "<span class=\"num\">{n}</span> required courses missing",
  result_all_met: "All required courses <span class=\"num zero\">met</span>",
  result_no_data_big: "No requirement data for this major yet",
  status_need: "Needs work before applying", status_done: "Core prerequisites met", status_nodata: "Official check needed",
  result_limit: "This compares your courses with official requirements; it is not an admissions decision and does not guarantee admission. Completing required courses is the baseline for eligibility.",
  result_limit_nodata: "We don't yet have a requirement list for this major checked against the official source. Please verify directly via the official link below. Admission is not guaranteed.",
  verify_ok_title: "Verified · {school} {major} prerequisites",
  verify_ok_body: "Checked against the official source on {date}. Requirements can change, so re-check the official page before applying.",
  verify_warn_title: "Official check needed · {school} {major}",
  verify_warn_body: "These requirements have not yet been fully checked against the official source. Treat the list below as a reference and confirm on the university's official page before applying.",
  official_source: "View official source",
  sec_required: "Required courses",
  sec_required_sub: "Courses to complete before applying. Marking one as planned recalculates what's left.",
  sec_recommended: "Recommended courses",
  sec_recommended_sub: "Not required, but they show major preparation.",
  sec_conditions: "Other conditions",
  sec_conditions_sub: "GPA, credit, and grade conditions — not counted as missing courses.",
  state_missing: "Required · missing", state_met: "Met", state_planned: "Planned", state_rec_missing: "Recommended · missing",
  why_required: "Required for this major", why_recommended: "Recommended for this major",
  plan_mark: "Mark as planned", plan_cancel: "Undo plan",
  whatif_none: "Tap <b>Mark as planned</b> next to a missing course to see how many required courses would remain.",
  whatif_after: "If you complete the planned courses, <b>{n}</b> required courses remain.",
  whatif_done_plan: " That plan covers the required courses before applying.",
  whatif_more_plan: " Put the rest in the following term's plan.",
  whatif_all_met: "Required courses are covered. Next up: <b>recommended courses</b>, GPA, and essays.",
  gpa_compare_title: "Where your GPA sits",
  gpa_compare_body: "Your range {mine} · {school} admitted-student GPA {range} ({source}). A range comparison only — not an admission prediction.",
  next_title: "Next steps",
  next1_t: "Put missing required courses in next term's registration",
  next1_d: "For sequenced subjects like calculus, check prerequisites first. The roadmap below shows a term-by-term layout.",
  next2_t: "Confirm your current courses count toward the requirement",
  next2_d: "California CC students: check ASSIST articulation. Others: compare with the target university's official requirement page. Recognition depends on your current school.",
  next3_t: "Put application and grade-update deadlines on your calendar",
  next3_d: "Deadlines differ by school. Confirm this year's dates on the official admissions page.",
  source_title: "Where do these numbers come from?",
  source_basis: "<b>Basis</b> — We compared the official {school} {major} requirement list with the courses you entered, by course name. Whether your current school's course is recognized as the same course depends on your school.",
  source_basis_unverified: "<b>Basis</b> — A reference result comparing a not-yet-verified list with the courses you entered, by course name. Recognition depends on your current school.",
  source_date: "<b>Verified</b> — checked against the official source on {date}.",
  pass_kicker: "Application cycle pass",
  pass_title: "More target schools, changing requirements — covered.",
  pass_body: "Unlimited checks, term-by-term roadmap, school comparison, essay strategy for one school, deadline alerts, verification-update alerts for your major, and a course checklist PDF.",
  pass_price: "<b>Price not final</b>",
  pass_cta: "See pricing",
  act_roadmap: "View term-by-term roadmap", act_other_school: "Check another school (up to 3 free)",
  act_explore_major: "See more majors at this school", act_redo_courses: "Change courses and re-check",
  result_saved_note: "Your result is saved on this device only.",
  free_limit_title: "The free check covers up to 3 targets",
  free_limit_body: "You've already checked 3 targets. The paid features will allow unlimited checks when it launches. Join the launch list below.",
  explore_title: "Explore schools & majors",
  explore_sub: "Pick a school to see only its majors. The Verified badge only appears on majors checked against official sources.",
  explore_search_ph: "Search schools",
  explore_empty: "No results. Try a different name.",
  explore_verified_sub: "{n} verified majors",
  explore_no_verified_sub: "Major requirements need official check",
  back_schools: "← Back to school list",
  detail_deadline: "Fall application deadline", detail_rate: "Transfer admit rate", detail_gpa: "Admitted-student GPA",
  detail_source: "Statistics source", detail_official_page: "View this school's requirements page",
  detail_diagnose: "Run the free check for this major",
  detail_no_req_data: "We don't yet have a course list for this major checked against the official source. We won't invent requirements — please check the university's official page.",
  stats_note: "Admit rates and GPA come from statistics the school publishes; figures can differ by major. Unpublished items are not shown.",
  roadmap_title: "Term-by-term roadmap",
  roadmap_sub: "An example layout for {school} {major}, missing required courses first.",
  semester_n: "Term {n}",
  roadmap_empty: "No required courses are missing — only recommended ones remain, or everything is met.",
  roadmap_note: "Ordering follows typical prerequisite sequences and is an example. Confirm actual term offerings and prerequisites in your current school's catalog. Spreading required courses across terms is safer than stacking them.",
  roadmap_need_target: "The roadmap is built from a check result. Run the free check first.",
  pricing_title: "The check is free.<br>Pay only for the prep season.",
  pricing_sub: "Transfer prep has a season. Use the pass for the 3 application months instead of subscribing all year.",
  plan_free: "Free check", plan_free_amount: "<b>₩0</b>",
  free_f1: "Check up to 3 target school/major pairs", free_f2: "See missing required & recommended courses",
  free_f3: "Verified badges with official source links", free_f4: "Start without sign-up or payment info",
  plan_season: "Application cycle pass", season_badge: "Recommended for application season",
  season_amount: "<b>Price not final</b>",
  season_f1: "Unlimited school/major checks", season_f2: "Term-by-term roadmap and school comparison",
  season_f3: "Essay strategy for one school included", season_f4: "Deadline alerts and verification-update alerts",
  season_f5: "Course checklist PDF",
  plan_monthly: "Monthly plan", monthly_amount: "<b>Price not final</b>",
  monthly_f1: "Same features as the paid features", monthly_f2: "For longer prep timelines; cancel anytime",
  waitlist_cta: "Join the launch list (email)",
  pricing_note: "Paid features are in preparation. Only the free check is available now, and no payment is processed.<br>Admission is not guaranteed. Verified information shows the date it was checked against the official source, and requirement changes trigger update alerts.",
  faq_title: "Frequently asked questions",
  faq1_q: "How is this different from ASSIST?",
  faq1_a: "ASSIST centers on course articulation from California community colleges to UC/CSU. TransferCheck covers universities beyond the UC system, compares required and recommended courses by school and major on one screen, calculates what's missing from the courses you've taken, and builds a term roadmap. Verified items link to the official source so you can compare directly.",
  faq2_q: "What if the data is wrong?",
  faq2_a: "Verified items show the date they were checked against the official source. If anything differs from the official source, email us and we'll re-check and fix it. Items marked \"Official check needed\" have not been checked yet, so confirm them on the university's official page before applying.",
  faq3_q: "Do you guarantee admission?",
  faq3_a: "No. This service prevents you from losing eligibility over missing prerequisites. Admission depends on GPA, essays, the applicant pool, and more.",
  faq4_q: "Isn't the free check enough?",
  faq4_a: "If you have one or two targets and a course plan already, free may be enough. The paid features is for multiple targets, or managing the roadmap, deadline alerts, and requirement-change alerts in one place.",
  essay_title: "Essay strategy guide",
  essay_sub: "Essay features will be included in the paid features at launch. For now, check your prerequisites with the free check.",
  essay_status_title: "Current status: in preparation",
  essay_status_body: "We don't offer essay generation or editing yet. Rather than pretend a non-working feature works, this page only explains what will be included.",
  essay_included_title: "Planned for the paid features",
  essay_i1: "Essay strategy for one target school (topic and structure)",
  essay_i2: "Material review connected to school/major requirements",
  essay_i3: "Managed alongside application deadlines",
  essay_honest: "This is not a service that writes your essay for you. It helps you structure your own experience in your own words. Admission is not guaranteed.",
  essay_cta_diag: "Start with the free check",
  waitlist_subject: "[TransferCheck] Paid features launch notification",
  waitlist_body: "Hello, I'd like to be notified when paid features launch.\nTarget university/major: \nPlanned application term: "
},
zh: {
  skip: "跳到正文",
  nav_diagnosis: "免费诊断", nav_explore: "学校·专业探索", nav_pricing: "价格", nav_essay: "文书指南",
  lang_label: "语言选择",
  footer_schools: "各学校转学要求", footer_terms: "使用条款", footer_privacy: "隐私政策",
  footer_refund: "退款与取消政策", footer_contact: "咨询：kimhamin060307@gmail.com",
  footer_note: "TransferCheck 是参考工具，不保证录取。标有“已核实”的要求附有与官方来源核对的日期，其余标为“需官方确认”。申请前请务必在目标大学官方页面确认最终要求。所有大学名称均为其所有者的商标，TransferCheck 与这些大学无官方合作关系。",
  home_eyebrow: "美国大学转学先修课诊断",
  home_h1: "不要因为漏修先修课<br>而错过<em>申请资格</em>。",
  home_lead: "目标大学·专业所需的课程中，你还缺几门？",
  home_cta: "开始免费诊断",
  home_trust: "无需注册即可查看结果 · 最多免费诊断 3 所目标大学<br><b>已核实</b>标记只出现在与官方来源核对过的专业上",
  home_explore_link: "先查看各学校要求", home_pricing_link: "查看价格", home_resume: "查看上次诊断结果",
  home_explore_desc: "诊断前先查看各学校·专业的必修课与核实状态",
  home_pricing_desc: "查看免费诊断范围与申请周期通行证内容",
  home_essay_desc: "查看申请周期通行证计划包含的文书策略",
  home_resume_desc: "载入保存在此设备上的上次输入与结果",
  ex_label: "诊断结果示例", ex_school: "UCLA · Mathematics",
  ex_big: "缺少必修课 <b>2 门</b>",
  ex_calc3: "Calculus 3 / Multivariable Calculus", ex_linordiff: "Linear Algebra or Differential Equations",
  ex_calc12: "Calculus 1 · 2", ex_cpp: "Introduction to Programming (C++)",
  tag_req_missing: "必修 · 未修", tag_met: "已满足", tag_rec: "推荐",
  how_title: "使用方式",
  how1_t: "选择目标大学·专业", how1_d: "选择学校后只显示该校的专业，并同时显示核实状态。",
  how2_t: "勾选已修课程", how2_d: "只列出与目标专业要求相关的课程，勾选已修的即可。",
  how3_t: "确认缺少的课程与下一步", how3_d: "必修、推荐、已满足分开显示，并提供官方来源链接与核实日期。",
  verify_explain: "<b>已核实</b>标记只出现在与大学官方页面直接核对过的专业要求上，并附来源链接与核实日期。尚未核对的专业标为<b>需官方确认</b>，我们不会编造不存在的要求。",
  badge_verified: "已核实", badge_needs: "需官方确认",
  verified_majors_exist: "有已核实专业",
  back: "返回", next: "下一步",
  chapter_situation: "我的情况", chapter_target: "目标", chapter_courses: "已修课程", chapter_review: "查看结果前",
  q1_title: "你现在在哪里学习？", q1_sub: "不询问学校名称，只需选择类型。",
  from_cc: "美国社区学院", from_4yr: "美国四年制大学", from_kr: "韩国大学", from_other: "其他",
  q2_title: "你想转学到哪所大学？",
  q2_sub: "核实状态因专业而异。选择学校后请在专业页面确认。",
  school_search_ph: "搜索学校名称（例：UCLA、Michigan）",
  school_no_result: "没有搜索结果，请换个名称试试。",
  loading_data: "正在加载学校·专业数据…",
  data_error: "数据加载失败，请检查网络后重试。",
  retry: "重试",
  q3_title: "你的目标专业是什么？",
  q3_sub: "只显示 {school} 的专业，并附核实状态。",
  major_search_ph: "搜索专业名称（例：Computer Science）",
  major_no_result: "该校没有搜索结果，请换个名称试试。",
  major_verified_on: "已与官方来源核对 · {date}",
  major_needs: "尚未与官方来源核对",
  q4_title: "你现在的 GPA 在哪个区间？",
  gpa_why_q: "为什么问这个？",
  gpa_why: "与缺少的课程无关，结果页会把你的区间与目标学校公布的录取者 GPA 区间（如有）对比。不需要精确数字。",
  gpa_none: "暂无",
  q5_title: "请选择你已经修过的课程",
  q5_sub: "只列出与 {school} {major} 要求相关的课程，正在修的也请包含。",
  chip_required: "必修", chip_recommended: "推荐",
  live_none: "尚未选择课程。如果一门都没修过，直接点下一步即可。",
  live_met: "目前已满足 <b>{total} 项必修要求中的 {met} 项</b>。结果页会显示缺少的课程。",
  q5_no_data_title: "该专业尚无要求数据",
  q5_no_data_body: "我们还没有与官方来源核对过的课程清单，因此不询问已修课程，结果页只说明如何自行确认。我们不会编造不存在的要求。",
  to_review: "确认输入",
  err_pick_one: "请选择一项。", err_pick_school: "请选择目标大学。", err_pick_major: "请选择目标专业。",
  review_title: "按以上内容诊断吗？", review_sub: "如有错误，可以修改后重新计算。",
  r_from: "当前学校", r_school: "目标大学", r_major: "目标专业", r_gpa: "GPA", r_taken: "已修课程",
  r_none: "无", edit: "修改", review_cta: "查看诊断结果",
  review_trust: "结果立即显示，无需注册或付款",
  result_kicker: "{school} · {major} 诊断结果",
  result_missing: "缺少必修课 <span class=\"num\">{n} 门</span>",
  result_all_met: "必修课已<span class=\"num zero\">全部满足</span>",
  result_no_data_big: "该专业尚无要求数据",
  status_need: "申请前需补修", status_done: "核心先修课已满足", status_nodata: "需官方确认",
  result_limit: "这是与官方要求核对的结果，不等于录取审查，也不保证录取。修完必修课是申请资格的基本条件。",
  result_limit_nodata: "该专业尚无与官方来源核对过的要求清单，请通过下方官方链接自行确认。不保证录取。",
  verify_ok_title: "已核实 · {school} {major} 先修课",
  verify_ok_body: "已与官方来源核对，核实日期 {date}。要求可能变更，申请前请再确认官方页面。",
  verify_warn_title: "需官方确认 · {school} {major}",
  verify_warn_body: "该专业要求尚未与官方来源完成核对。以下清单仅供参考，申请前务必在学校官方页面确认。",
  official_source: "查看官方来源",
  sec_required: "必修课",
  sec_required_sub: "申请前需修完的课程。标为“计划修读”后会重新计算剩余数量。",
  sec_recommended: "推荐课",
  sec_recommended_sub: "非必修，但能体现专业准备程度。",
  sec_conditions: "其他条件",
  sec_conditions_sub: "GPA、学分、成绩等非课程条件，不计入缺少课程数。",
  state_missing: "必修 · 未修", state_met: "已满足", state_planned: "计划修读", state_rec_missing: "推荐 · 未修",
  why_required: "目标专业必修要求", why_recommended: "目标专业推荐要求",
  plan_mark: "标为计划修读", plan_cancel: "取消计划",
  whatif_none: "点击缺少课程旁的<b>标为计划修读</b>，即可计算申请时还剩几门必修课。",
  whatif_after: "修完计划课程后，剩余必修课为 <b>{n} 门</b>。",
  whatif_done_plan: " 该计划可在申请前满足必修要求。",
  whatif_more_plan: " 其余请放入下一学期计划。",
  whatif_all_met: "必修要求已满足。接下来是<b>推荐课</b>、GPA 与文书准备。",
  gpa_compare_title: "GPA 位置",
  gpa_compare_body: "你的区间 {mine} · {school} 录取者 GPA {range}（{source}）。仅为区间对比，不代表录取可能性。",
  next_title: "下一步行动",
  next1_t: "把缺少的必修课排入下学期选课",
  next1_d: "微积分等有先后顺序的课程请先确认先修关系。下方路线图可查看学期安排。",
  next2_t: "确认当前学校课程是否被目标大学认可",
  next2_d: "加州社区学院请查 ASSIST 对照表，其他学校请与目标大学官方要求页面核对。认可与否因原学校而异。",
  next3_t: "把申请截止与成绩更新日期加入日历",
  next3_d: "各校截止日期不同，请在官方招生页面确认今年的时间。",
  source_title: "这些数字从何而来？",
  source_basis: "<b>判定标准</b> — 将 {school} {major} 官方要求清单与你输入的已修课程按课程名核对。当前学校课程是否被认可为同一门课，因原学校而异。",
  source_basis_unverified: "<b>判定标准</b> — 这是将尚未核实的清单与你输入的已修课程按课程名核对的参考结果。认可与否因原学校而异。",
  source_date: "<b>核实日期</b> — {date} 与官方来源核对。",
  pass_kicker: "申请周期通行证",
  pass_title: "目标学校增加、要求变更，都能应对。",
  pass_body: "无限次诊断、学期课程路线图、学校对比、1 所学校文书策略、截止提醒、目标专业核实更新提醒、申请课程清单 PDF，一次包含。",
  pass_price: "<b>价格未定</b>",
  pass_cta: "查看价格详情",
  act_roadmap: "查看学期路线图", act_other_school: "再诊断其他学校（免费最多 3 所）",
  act_explore_major: "查看该校更多专业要求", act_redo_courses: "修改已修课程重新诊断",
  result_saved_note: "结果只保存在此设备上。",
  free_limit_title: "免费诊断最多 3 个目标",
  free_limit_body: "你已诊断 3 个目标。申请周期通行证上线后可无限诊断。现在可在下方申请上线通知。",
  explore_title: "学校·专业探索",
  explore_sub: "选择学校后只显示该校专业。“已核实”标记只出现在与官方来源核对过的专业上。",
  explore_search_ph: "搜索学校名称",
  explore_empty: "没有搜索结果，请换个名称试试。",
  explore_verified_sub: "已核实专业 {n} 个",
  explore_no_verified_sub: "专业要求需官方确认",
  back_schools: "← 返回学校列表",
  detail_deadline: "秋季申请截止", detail_rate: "转学录取率", detail_gpa: "录取者 GPA",
  detail_source: "统计来源", detail_official_page: "查看该校要求页面",
  detail_diagnose: "用该专业免费诊断",
  detail_no_req_data: "该专业尚无与官方来源核对过的课程清单。我们不会编造要求，请在学校官方页面确认。",
  stats_note: "录取率与 GPA 来自学校公布的统计，各专业数值可能不同。未公布的项目不显示。",
  roadmap_title: "学期路线图",
  roadmap_sub: "以 {school} {major} 为准，优先安排缺少必修课的示例。",
  semester_n: "第 {n} 学期",
  roadmap_empty: "没有缺少的必修课，只剩推荐课或已全部满足。",
  roadmap_note: "顺序按一般先修关系排列，仅为示例。实际开课学期与先修要求请查当前学校课程目录。必修课分散到各学期比集中修读更稳妥。",
  roadmap_need_target: "路线图需基于诊断结果生成，请先进行免费诊断。",
  pricing_title: "诊断免费，<br>只为准备季付费。",
  pricing_sub: "转学准备有明确的季节。不必订阅一整年，只用申请季的 3 个月即可。",
  plan_free: "免费诊断", plan_free_amount: "<b>0 韩元</b>",
  free_f1: "最多诊断 3 个目标学校·专业", free_f2: "查看缺少的必修·推荐课",
  free_f3: "已核实标记与官方来源链接", free_f4: "无需注册或付款信息即可开始",
  plan_season: "申请周期通行证", season_badge: "申请季推荐",
  season_amount: "<b>价格未定</b>",
  season_f1: "目标学校·专业无限次诊断", season_f2: "学期课程路线图与学校对比",
  season_f3: "包含 1 所学校文书策略", season_f4: "申请截止提醒、核实更新提醒",
  season_f5: "申请课程清单 PDF",
  plan_monthly: "月订阅", monthly_amount: "<b>价格未定</b>",
  monthly_f1: "与申请周期通行证功能相同", monthly_f2: "适合长期准备，可随时取消",
  waitlist_cta: "申请上线通知（邮件）",
  pricing_note: "付费功能正在准备中。目前只能使用免费诊断，不会进行任何付款。<br>不保证录取。标有“已核实”的信息附有与官方来源核对的日期，要求变更时会发送更新提醒。",
  faq_title: "常见问题",
  faq1_q: "与 ASSIST 有什么不同？",
  faq1_a: "ASSIST 以加州社区学院转入 UC/CSU 的课程对照表为中心。TransferCheck 涵盖 UC 以外的大学，在同一页面对比各学校·专业的必修/推荐课，根据已修课程计算缺少的课程，并生成学期路线图。已核实项目附官方来源链接，可直接核对原文。",
  faq2_q: "数据有误怎么办？",
  faq2_a: "标有“已核实”的项目附有与官方来源核对的日期。如与官方来源不一致，请通过咨询邮箱告知，我们会重新核对并修正。标为“需官方确认”的项目尚未核对，申请前请在学校官方页面确认。",
  faq3_q: "保证录取吗？",
  faq3_a: "不保证。本服务的作用是防止因漏修先修课而失去申请资格。录取与否取决于 GPA、文书、申请者整体水平等多种因素。",
  faq4_q: "只用免费诊断不够吗？",
  faq4_a: "如果目标只有 1~2 所且已制定课程计划，免费版可能足够。申请周期通行证适合目标学校较多，或想一并管理学期路线图、截止提醒与要求变更提醒的用户。",
  essay_title: "文书策略指南",
  essay_sub: "文书功能将包含在申请周期通行证中上线。现在请先用免费诊断确认先修课。",
  essay_status_title: "当前状态：准备中",
  essay_status_body: "目前尚不提供文书生成或修改功能。为了不把不能用的功能装作能用，本页只说明计划包含的内容。",
  essay_included_title: "申请周期通行证计划包含",
  essay_i1: "1 所目标学校文书策略（选题与结构设计）",
  essay_i2: "结合学校·专业要求的素材检查",
  essay_i3: "与申请截止日程一并管理",
  essay_honest: "这不是代写文书的服务，只帮助你用自己的话组织自己的经历。不保证录取。",
  essay_cta_diag: "先进行免费诊断",
  waitlist_subject: "[TransferCheck] 申请周期通行证上线通知申请",
  waitlist_body: "您好，我想申请付费功能上线通知。\n目标大学/专业：\n计划申请时间："
}
};
// Sources: admission.ucla.edu transfer major preparation (College /
// Engineering) and seasoasa.ucla.edu HSSEAS transfer requirements.

/* ---------- P0 (2026-12-25): trust-debt copy, preflight, waitlist, method ---------- */
Object.assign(I18N.ko, {
  home_lead: "목표 대학·전공에 필요한 과목 중 내가 아직 안 들은 게 몇 개인지 확인하세요.",
  home_pricing_link: "무료 범위와 출시 알림", home_pricing_desc: "무료 진단 범위와 준비 중인 유료 기능, 출시 알림 신청을 확인하세요",
  home_essay_desc: "준비 중인 에세이 전략 안내를 확인하세요",
  nav_pricing: "무료·출시 알림", nav_method: "검증 방법",
  home_method_link: "검증 방법과 운영자 소개", home_method_desc: "검증 완료 배지의 기준, 출처 확인 방법, 한계를 공개합니다",
  pass_kicker: "준비 중인 유료 기능", pass_price: "가격은 아직 확정되지 않았습니다. 출시 알림에서 가격 가설 설문에 참여할 수 있어요.",
  pass_cta: "출시 알림과 설문 보기",
  free_limit_body: "이미 3곳을 진단하셨어요. 유료 기능이 출시되면 더 많은 목표를 관리할 수 있습니다. 지금은 아래에서 출시 알림을 신청할 수 있어요.",
  pricing_title: "진단은 무료입니다.<br>유료 기능은 준비 중이에요.",
  pricing_sub: "지금은 무료 진단만 이용할 수 있고 결제는 진행되지 않습니다. 아래에서 출시 알림을 신청하고, 가격 가설 설문에 참여해 주세요. 설문 가격은 확정가가 아닙니다.",
  plan_season: "지원 사이클 패스 (준비 중)", season_badge: "출시 준비 중",
  season_amount: "<b>가격 미확정</b>",
  season_f1: "목표 학교·전공 진단 무제한", season_f2: "다학교 비교와 학기별 로드맵",
  season_f3: "에세이 전략 1개 학교 포함", season_f4: "지원 마감·요건 변경·검증 업데이트 알림",
  season_f5: "신청 과목 체크리스트",
  plan_monthly: "학부모 리포트 (준비 중)", monthly_amount: "<b>가격 미확정</b>",
  monthly_f1: "목표·부족 과목·일정을 한 장으로 정리한 공유용 리포트", monthly_f2: "학생 진단 결과를 바탕으로 생성",
  pricing_note: "유료 기능은 출시 준비 중이며, 지금 신청하는 것은 출시 알림뿐입니다. 예약·우선권·할인은 제공하지 않고, 결제도 진행되지 않습니다.<br>합격 보장은 하지 않습니다. 검증 완료로 표시한 정보는 공식 출처와 대조한 날짜를 함께 보여드립니다.",
  faq4_a: "목표가 1~2곳이고 이미 과목 계획을 세웠다면 무료로 충분할 수 있습니다. 준비 중인 유료 기능은 목표 학교가 여러 곳이거나, 비교·로드맵·마감 알림까지 한 번에 관리하고 싶을 때를 위한 것입니다.",
  essay_sub: "에세이 전략은 준비 중인 유료 기능에 포함될 예정입니다. 지금은 무료 진단으로 선수과목부터 확인하세요.",
  essay_included_title: "유료 기능에 포함 예정",
  waitlist_subject: "[TransferCheck] 출시 알림 신청",
  waitlist_body: "안녕하세요. 유료 기능 출시 알림을 신청합니다.",
  pf_verified_title: "검증 완료 전공이에요",
  pf_verified_body: "공식 출처와 대조를 마친 요건으로 진단합니다. 검증일 {date}.",
  pf_unverified_title: "이 전공은 아직 공식 출처 대조 전이에요",
  pf_unverified_body: "아래 목록은 참고용이며 없는 요건을 지어내지 않습니다. 그대로 진행하거나, 검증 완료된 인접 전공으로 바꾸거나, 검증이 끝나면 알림을 받을 수 있어요.",
  pf_proceed: "그래도 이 전공으로 진행하기",
  pf_adjacent: "검증 완료된 인접 전공",
  pf_alert_title: "검증 완료 알림 받기",
  pf_alert_body: "이 전공 검증이 끝나면 이메일로 알려드립니다. 신청하면 메일 앱이 열리고, 보내기를 눌러야 신청이 완료됩니다.",
  pf_email_ph: "이메일 주소",
  pf_alert_cta: "검증 완료 알림 신청",
  pf_email_err: "이메일 주소를 확인해 주세요.",
  pf_alert_done: "메일 앱에서 보내기를 눌러 신청을 완료해 주세요.",
  dl_chip_label: "링크로 선택된 목표",
  dl_chip_clear: "지우기",
  dl_chip_note: "목표 학교·전공만 미리 선택됐어요. 본인 정보는 입력되지 않았습니다. 한 번 눌러 바꿀 수 있어요.",
  wl_title: "출시 알림 신청",
  wl_body: "유료 기능이 출시되면 이메일로 알려드립니다. 신청하면 메일 앱이 열리고, 보내기를 눌러야 신청이 완료됩니다. 예약이나 우선권은 제공하지 않습니다.",
  wl_email_ph: "이메일 주소",
  wl_payer_q: "주로 누가 비용을 낼 것 같나요? (선택)",
  wl_payer_student: "학생 본인", wl_payer_parent: "학부모", wl_payer_other: "그 외",
  wl_price_q: "만약 출시된다면, 지원 사이클 패스 가격으로 어느 쪽이 적당한가요? (가설 설문, 확정가 아님)",
  wl_price_none: "안 산다", wl_price_skip: "건너뛰기",
  wl_target_q: "목표 대학·전공 (선택)",
  wl_cta: "출시 알림 신청하기",
  wl_done: "메일 앱에서 보내기를 눌러 신청을 완료해 주세요.",
  wl_email_err: "이메일 주소를 확인해 주세요.",
  method_title: "검증 방법과 운영자 소개",
  method_sub: "TransferCheck이 어떤 정보를 어떻게 확인하고, 무엇을 하지 못하는지 공개합니다.",
  m1_t: "검증 완료 배지의 기준",
  m1_b: "공식 대학 페이지나 ASSIST 같은 공식 출처와 직접 대조한 전공 요건에만 검증 완료 배지를 붙이고, 출처 링크와 검증 날짜를 함께 보여드립니다. 아직 대조하지 않은 전공은 공식 확인 필요로 표시하며, 없는 요건을 지어내거나 템플릿 값으로 채우지 않습니다.",
  m2_t: "검증 순서",
  m2_b: "수요가 많은 학교·전공부터 검증합니다. 검증 완료 알림 신청이 많은 전공은 순서를 앞당깁니다. 요건은 학년도마다 바뀔 수 있어 주기적으로 다시 대조합니다.",
  m3_t: "진단이 하는 일과 못 하는 일",
  m3_b: "목표 전공 요건과 입력하신 이수 과목을 대조해 빠진 과목을 알려드립니다. 학점 인정 최종 결정은 목표 대학 권한이며, 에세이의 질이나 합격 확률은 판단하지 않습니다. 합격을 보장하지 않습니다.",
  m4_t: "운영자",
  m4_b: "미국 대학에 재학 중인 학생이 개인으로 운영합니다. 대학이나 유학원과 공식 제휴 관계가 없습니다. 그래서 검증 범위 밖 정보는 팔지 않고, 무료 알림으로 안내합니다.",
  m5_t: "오류 신고",
  m5_b: "표시 내용과 공식 출처가 다르면 아래 이메일로 알려주세요. 재대조 후 수정하고, 수정 이력을 남깁니다.",
  error_report: "오류 신고하기 (이메일)",
  footer_method: "검증 방법"
});
Object.assign(I18N.en, {
  home_lead: "See how many required courses you still need for your target university and major.",
  home_pricing_link: "Free scope & launch list", home_pricing_desc: "See what the free check covers and join the launch list for paid features in preparation",
  home_essay_desc: "See the essay strategy planned for paid features",
  nav_pricing: "Free & launch list", nav_method: "How we verify",
  home_method_link: "How we verify & who runs this", home_method_desc: "Our verification standard, sources, and limits, in the open",
  pass_kicker: "Paid features in preparation", pass_price: "Pricing is not final yet. Join the launch list to answer a short price-hypothesis survey.",
  pass_cta: "See launch list & survey",
  free_limit_body: "You've already checked 3 targets. Paid features in preparation will let you manage more targets. Join the launch list below.",
  pricing_title: "The check is free.<br>Paid features are in preparation.",
  pricing_sub: "Only the free check is available now and no payment is processed. Join the launch list below and answer a price-hypothesis survey. Survey prices are not final prices.",
  plan_season: "Application cycle pass (in preparation)", season_badge: "In preparation",
  season_amount: "<b>Price not final</b>",
  season_f1: "Unlimited school/major checks", season_f2: "Multi-school comparison and term roadmap",
  season_f3: "Essay strategy for one school included", season_f4: "Deadline, requirement-change and verification alerts",
  season_f5: "Course application checklist",
  plan_monthly: "Parent report (in preparation)", monthly_amount: "<b>Price not final</b>",
  monthly_f1: "A one-page shareable summary of targets, missing courses and timeline", monthly_f2: "Generated from the student's check result",
  pricing_note: "Paid features are in preparation; joining now only signs you up for a launch notification. No reservation, priority or discount is offered, and no payment is processed.<br>Admission is not guaranteed. Verified information shows the date it was checked against the official source.",
  faq4_a: "If you have one or two targets and a course plan already, free may be enough. Paid features in preparation are for multiple targets, or managing comparison, roadmap and deadline alerts in one place.",
  essay_sub: "Essay strategy is planned for paid features in preparation. For now, check your prerequisites with the free check.",
  essay_included_title: "Planned for paid features",
  waitlist_subject: "[TransferCheck] Launch notification signup",
  waitlist_body: "Hello, I'd like to be notified when paid features launch.",
  pf_verified_title: "This major is verified",
  pf_verified_body: "We check against requirements compared with the official source. Verified {date}.",
  pf_unverified_title: "This major has not been checked against official sources yet",
  pf_unverified_body: "The list below is for reference only; we do not invent requirements. You can proceed anyway, switch to a verified related major, or get notified when verification is done.",
  pf_proceed: "Proceed with this major anyway",
  pf_adjacent: "Verified related majors",
  pf_alert_title: "Get notified when verified",
  pf_alert_body: "We'll email you when this major is verified. Submitting opens your mail app; press send to complete signup.",
  pf_email_ph: "Email address",
  pf_alert_cta: "Notify me when verified",
  pf_email_err: "Please check your email address.",
  pf_alert_done: "Press send in your mail app to complete signup.",
  dl_chip_label: "Target from link",
  dl_chip_clear: "Clear",
  dl_chip_note: "Only the target school/major is pre-selected. No personal information was filled in. Tap to change it.",
  wl_title: "Join the launch list",
  wl_body: "We'll email you when paid features launch. Submitting opens your mail app; press send to complete signup. No reservation or priority is offered.",
  wl_email_ph: "Email address",
  wl_payer_q: "Who would most likely pay? (optional)",
  wl_payer_student: "The student", wl_payer_parent: "A parent", wl_payer_other: "Someone else",
  wl_price_q: "If it launches, which price for an application cycle pass feels right? (hypothesis survey, not a final price)",
  wl_price_none: "Would not buy", wl_price_skip: "Skip",
  wl_target_q: "Target university/major (optional)",
  wl_cta: "Join the launch list",
  wl_done: "Press send in your mail app to complete signup.",
  wl_email_err: "Please check your email address.",
  method_title: "How we verify & who runs this",
  method_sub: "How TransferCheck checks information, and what it cannot do.",
  m1_t: "What the Verified badge means",
  m1_b: "Only major requirements checked directly against official university pages or official sources such as ASSIST get the Verified badge, with a source link and verification date. Majors not yet checked are marked as needing an official check; we never invent requirements or fill them with template values.",
  m2_t: "Verification order",
  m2_b: "We verify high-demand schools and majors first. Majors with many verification-alert signups move up the queue. Requirements can change each academic year, so we re-check periodically.",
  m3_t: "What the check does and does not do",
  m3_b: "We compare target-major requirements with the courses you entered and show what is missing. Final credit recognition is the target university's decision; we do not judge essay quality or admission probability, and we do not guarantee admission.",
  m4_t: "Operator",
  m4_b: "Run by an individual student studying at a U.S. university, with no official affiliation with any university or agency. That is why we do not sell information outside our verified scope and offer free alerts instead.",
  m5_t: "Report an error",
  m5_b: "If anything differs from the official source, email us below. We re-check, fix it, and keep a correction record.",
  error_report: "Report an error (email)",
  footer_method: "How we verify"
});
Object.assign(I18N.zh, {
  home_lead: "确认目标大学·专业所需的课程中你还缺几门。",
  home_pricing_link: "免费范围与上线通知", home_pricing_desc: "查看免费诊断范围，并申请准备中的付费功能上线通知",
  home_essay_desc: "查看准备中的文书策略说明",
  nav_pricing: "免费·上线通知", nav_method: "核实方法",
  home_method_link: "核实方法与运营者介绍", home_method_desc: "公开已核实徽章的标准、来源确认方式与局限",
  pass_kicker: "准备中的付费功能", pass_price: "价格尚未确定。申请上线通知时可参与价格假设问卷。",
  pass_cta: "查看上线通知与问卷",
  free_limit_body: "你已经诊断了 3 个目标。付费功能上线后可管理更多目标。现在可在下方申请上线通知。",
  pricing_title: "诊断免费。<br>付费功能正在准备中。",
  pricing_sub: "目前只能使用免费诊断，不会进行任何付款。请在下方申请上线通知，并参与价格假设问卷。问卷价格不是最终价格。",
  plan_season: "申请周期通行证（准备中）", season_badge: "准备中",
  season_amount: "<b>价格未定</b>",
  season_f1: "目标学校·专业无限次诊断", season_f2: "多学校对比与学期路线图",
  season_f3: "包含 1 所学校文书策略", season_f4: "截止、要求变更与核实更新提醒",
  season_f5: "申请课程清单",
  plan_monthly: "家长报告（准备中）", monthly_amount: "<b>价格未定</b>",
  monthly_f1: "将目标、缺少课程与时间表整理成一页可分享报告", monthly_f2: "基于学生诊断结果生成",
  pricing_note: "付费功能正在准备中，现在申请的只是上线通知。不提供预订、优先权或折扣，也不会进行付款。<br>不保证录取。标有“已核实”的信息附有与官方来源核对的日期。",
  faq4_a: "如果目标只有 1–2 所且已制定课程计划，免费可能足够。准备中的付费功能适合目标学校较多，或想一并管理对比、路线图与截止提醒的人。",
  essay_sub: "文书策略计划包含在准备中的付费功能中。现在先用免费诊断确认先修课。",
  essay_included_title: "计划包含在付费功能中",
  waitlist_subject: "[TransferCheck] 上线通知申请",
  waitlist_body: "您好，我想申请付费功能上线通知。",
  pf_verified_title: "该专业已核实",
  pf_verified_body: "将按与官方来源核对过的要求诊断。核实日期 {date}。",
  pf_unverified_title: "该专业尚未与官方来源核对",
  pf_unverified_body: "下方清单仅供参考，我们不会编造要求。你可以继续、改选已核实的相关专业，或在核实完成后收到通知。",
  pf_proceed: "仍用该专业继续",
  pf_adjacent: "已核实的相关专业",
  pf_alert_title: "核实完成时通知我",
  pf_alert_body: "该专业核实完成后会发邮件通知。提交后会打开邮件应用，按发送才算完成申请。",
  pf_email_ph: "邮箱地址",
  pf_alert_cta: "申请核实完成通知",
  pf_email_err: "请检查邮箱地址。",
  pf_alert_done: "请在邮件应用中按发送完成申请。",
  dl_chip_label: "链接选择的目标",
  dl_chip_clear: "清除",
  dl_chip_note: "仅预选了目标学校·专业，没有填入个人信息。点按即可更改。",
  wl_title: "申请上线通知",
  wl_body: "付费功能上线时会发邮件通知。提交后会打开邮件应用，按发送才算完成申请。不提供预订或优先权。",
  wl_email_ph: "邮箱地址",
  wl_payer_q: "主要由谁付费？（可选）",
  wl_payer_student: "学生本人", wl_payer_parent: "家长", wl_payer_other: "其他",
  wl_price_q: "如果上线，申请周期通行证什么价格合适？（假设问卷，不是最终价格）",
  wl_price_none: "不会买", wl_price_skip: "跳过",
  wl_target_q: "目标大学·专业（可选）",
  wl_cta: "申请上线通知",
  wl_done: "请在邮件应用中按发送完成申请。",
  wl_email_err: "请检查邮箱地址。",
  method_title: "核实方法与运营者介绍",
  method_sub: "公开 TransferCheck 如何核实信息，以及做不到什么。",
  m1_t: "“已核实”徽章的标准",
  m1_b: "只有与官方大学页面或 ASSIST 等官方来源直接核对过的专业要求才带“已核实”徽章，并附来源链接与核实日期。尚未核对的专业标为“需官方确认”；我们不会编造要求，也不会用模板值填充。",
  m2_t: "核实顺序",
  m2_b: "先核实需求高的学校·专业。核实完成通知申请多的专业会提前。要求可能随学年变化，因此会定期重新核对。",
  m3_t: "诊断能做与不能做的",
  m3_b: "将目标专业要求与你输入的已修课程核对，显示缺少的课程。学分认可的最终决定权在目标大学；我们不判断文书质量或录取概率，也不保证录取。",
  m4_t: "运营者",
  m4_b: "由在美国大学就读的学生个人运营，与任何大学或机构无官方合作。因此不销售核实范围外的信息，而是提供免费通知。",
  m5_t: "报告错误",
  m5_b: "如显示内容与官方来源不同，请通过下方邮箱告知。我们会重新核对、修正并保留修正记录。",
  error_report: "报告错误（邮件）",
  footer_method: "核实方法"
});

const UCLA_ENG_SOURCE = "https://admission.ucla.edu/apply/transfer/deciding-on-major/major-preparation-engineering";
const UCLA_ENG_COMMON = [
  "English Composition 1", "English Composition 2",
  "Calculus I", "Calculus II", "Calculus III (Multivariable Calculus)",
  "Differential Equations", "Linear Algebra",
  "Physics 1: Mechanics", "Physics 2: Electricity and Magnetism (Electromagnetism)",
  "Physics 3: Waves, Sound, Heat, Optics and Modern Physics",
  "General Chemistry 1 with Lab", "General Chemistry 2 with Lab",
  "Computer Programming",
  "One course in Humanities or Social Sciences"
];
const UCLA_ENG_NO_CHEM = UCLA_ENG_COMMON.filter(c => !c.startsWith("General Chemistry"));
const UCLA_ENG_ONE_CHEM = UCLA_ENG_COMMON.filter(c => c !== "General Chemistry 2 with Lab");
const UCLA_ENG_NO_DIFFEQ = UCLA_ENG_COMMON.filter(c => c !== "Differential Equations")
  .concat(["Mathematics of Engineering"]);
const VERIFIED_REQUIREMENT_OVERRIDES = {
  "ucla-computer-science": {
    requiredCourses: UCLA_ENG_NO_CHEM,
    recommendedCourses: ["Data Structures", "Computer Organization / Assembly Language", "Digital Logic", "Discrete Mathematics"],
    source: UCLA_ENG_SOURCE
  },
  "ucla-computer-science-and-engineering": {
    requiredCourses: UCLA_ENG_NO_CHEM,
    recommendedCourses: ["Circuit Analysis", "Data Structures", "Computer Organization / Assembly Language", "Digital Logic", "Discrete Mathematics"],
    source: UCLA_ENG_SOURCE
  },
  "ucla-computer-engineering": {
    // Admission page says no chemistry required; HSSEAS page is ambiguous
    // for this major, so confidence stays needs_source_check.
    requiredCourses: UCLA_ENG_NO_CHEM,
    recommendedCourses: ["Data Structures", "Computer Organization / Assembly Language", "Digital Logic", "Discrete Mathematics"],
    source: UCLA_ENG_SOURCE, verified: false
  },
  "ucla-electrical-engineering": {
    requiredCourses: UCLA_ENG_ONE_CHEM,
    recommendedCourses: ["Circuit Analysis", "Circuit Analysis Lab", "Data Structures", "Computer Organization / Assembly Language", "Digital Logic"],
    source: UCLA_ENG_SOURCE
  },
  "ucla-mechanical-engineering": {
    requiredCourses: UCLA_ENG_NO_DIFFEQ,
    recommendedCourses: ["Differential Equations", "Circuit Analysis", "Engineering Materials", "Statics and Dynamics", "Statics and Strength of Materials", "MATLAB for Scientists and Engineers"],
    source: UCLA_ENG_SOURCE
  },
  "ucla-aerospace-engineering": {
    requiredCourses: UCLA_ENG_NO_DIFFEQ,
    recommendedCourses: ["Differential Equations", "Circuit Analysis", "Engineering Materials", "Statics and Dynamics", "Statics and Strength of Materials", "MATLAB for Scientists and Engineers"],
    source: UCLA_ENG_SOURCE
  },
  "ucla-civil-engineering": {
    requiredCourses: UCLA_ENG_COMMON,
    recommendedCourses: ["Engineering Materials", "Statics", "Statics and Strength of Materials", "MATLAB for Scientists and Engineers"],
    source: UCLA_ENG_SOURCE
  },
  "ucla-chemical-engineering": {
    requiredCourses: UCLA_ENG_COMMON.concat(["Organic Chemistry 1", "Organic Chemistry 2"]),
    recommendedCourses: ["MATLAB for Scientists and Engineers"],
    source: UCLA_ENG_SOURCE
  },
  "ucla-bioengineering": {
    requiredCourses: UCLA_ENG_COMMON.concat(["Organic Chemistry 1", "Organic Chemistry 2"]),
    recommendedCourses: ["Biology for the Major with Lab (one year)", "Circuit Analysis", "MATLAB for Scientists and Engineers"],
    source: UCLA_ENG_SOURCE
  },
  "ucla-business-economics": {
    requiredCourses: ["Microeconomics", "Macroeconomics", "Calculus I", "Calculus II", "Calculus III (Multivariable Calculus)", "Introduction to Financial Accounting", "Introduction to Managerial Accounting"],
    recommendedCourses: [],
    source: "https://admission.ucla.edu/apply/transfer/deciding-on-major/major-preparation-the-college/requirements-for-business-economics"
  },
  "ucla-economics": {
    requiredCourses: ["Microeconomics", "Macroeconomics", "Calculus I", "Calculus II", "Calculus III (Multivariable Calculus)"],
    recommendedCourses: ["Linear Algebra"],
    source: "https://admission.ucla.edu/apply/transfer/deciding-on-major/major-preparation-the-college/requirements-for-economics"
  },
  "ucla-psychology": {
    requiredCourses: ["Introduction to Psychology", "Biology 1 (Introduction to Biology)", "Introduction to Physics or Chemistry or Calculus", "Introduction to Philosophy", "Statistics or Finite Mathematics or Computer Science Theory or C++ Programming"],
    recommendedCourses: [],
    source: "https://admission.ucla.edu/apply/transfer/deciding-on-major/major-preparation-the-college/requirements-for-psychology"
  },
  "ucla-political-science": {
    requiredCourses: ["Three courses from: Introduction to Political Theory, International Relations / World Politics, Introduction to American Government, Introduction to Comparative Politics, Politics and Strategy, Diversity and Disagreement, Statistics (approved courses only)"],
    recommendedCourses: [],
    source: "https://admission.ucla.edu/apply/transfer/deciding-on-major/major-preparation-the-college/requirements-for-political-science"
  },
  "ucla-sociology": {
    requiredCourses: ["Introduction to Sociology", "Statistics"],
    recommendedCourses: [],
    source: "https://admission.ucla.edu/apply/transfer/deciding-on-major/major-preparation-the-college/requirements-for-sociology"
  },
  "ucla-mathematics": {
    requiredCourses: ["Calculus 1", "Calculus 2", "Calculus 3 / Multivariable Calculus", "Linear Algebra or Differential Equations"],
    recommendedCourses: ["Linear Algebra", "Differential Equations", "Introduction to Programming (C++)"],
    source: "https://admission.ucla.edu/apply/transfer/deciding-on-major/major-preparation-the-college/requirements-for-mathematics-majors"
  },
  "ucla-statistics": {
    requiredCourses: ["Introduction to Statistics (approved courses only)", "Calculus 1", "Calculus 2", "Calculus 3 / Multivariable Calculus", "Linear Algebra (Fall 2026 and later)"],
    recommendedCourses: [],
    source: "https://admission.ucla.edu/apply/transfer/deciding-on-major/major-preparation-the-college/requirements-for-statistics"
  },
  "ucla-biology": {
    requiredCourses: ["Biology 1 with Lab (for the major)", "Biology 2 with Lab (for the major)", "Calculus I", "Calculus II", "General Chemistry 1 with Lab", "General Chemistry 2 with Lab", "Organic Chemistry with Lab (one semester)"],
    recommendedCourses: ["Organic Chemistry with Lab (second semester)", "Calculus-Based Physics: Mechanics", "Calculus-Based Physics: Electricity and Magnetism"],
    source: "https://admission.ucla.edu/apply/transfer/deciding-on-major/major-preparation-the-college/requirements-for-life-sciences-majors"
  },
  "ucla-chemistry": {
    requiredCourses: ["Calculus 1", "Calculus 2", "Calculus 3 / Multivariable Calculus", "Linear Algebra", "General Chemistry with Lab (one year)", "Organic Chemistry with Lab", "Calculus-Based Physics with Lab"],
    recommendedCourses: ["Calculus-Based Physics with Lab (second semester)", "Organic Chemistry with Lab (second semester)"],
    source: "https://admission.ucla.edu/apply/transfer/deciding-on-major/major-preparation-the-college/requirements-for-chemistry-majors"
  },
  "ucla-communication": {
    requiredCourses: ["Introduction to Interpersonal and Mass Communication", "Principles of Public Speaking", "Introduction to Linguistics or Meaning of Communication or Culture in Communication", "Statistics", "Three courses from: Introductory Psychology, Introduction to American Government, Introductory Sociology, Microeconomics or Introduction to Political Economy"],
    recommendedCourses: [],
    source: "https://admission.ucla.edu/apply/transfer/deciding-on-major/major-preparation-the-college/requirements-for-communication"
  },
  "ucla-history": {
    requiredCourses: ["Two semester (or three quarter) courses in History: United States, Europe, Africa, Asia, Latin America, Near East / Middle East, or Science and Technology"],
    recommendedCourses: ["Additional History courses (three or more strongly recommended)"],
    source: "https://admission.ucla.edu/apply/transfer/deciding-on-major/major-preparation-the-college/requirements-for-history"
  },
  "ucla-english": {
    requiredCourses: ["English Composition (expository writing)", "Critical Reading and Writing", "Survey of Literature in English: British Literature to 1850", "Survey of Literature in English: British Literature from 1850 or American Literature"],
    recommendedCourses: ["Foreign Language (two years of one language, or language plus literature in translation)"],
    source: "https://admission.ucla.edu/apply/transfer/deciding-on-major/major-preparation-the-college/requirements-for-english"
  },
  "ucla-neuroscience": {
    requiredCourses: ["Biology 1 with Lab (for the major)", "Biology 2 with Lab (for the major)", "Calculus I", "Calculus II", "General Chemistry 1 with Lab", "General Chemistry 2 with Lab", "Organic Chemistry with Lab (one semester)"],
    recommendedCourses: ["Organic Chemistry with Lab (second semester)", "Calculus-Based Physics: Mechanics", "Calculus-Based Physics: Electricity and Magnetism"],
    source: "https://admission.ucla.edu/apply/transfer/deciding-on-major/major-preparation-the-college/requirements-for-life-sciences-majors"
  },
  // UC Berkeley (checked 2026-12-22). Sociology/Media Studies/Energy/
  // Engineering Math & Statistics verified against ASSIST 2026-2027
  // agreements. Other L&S entries are official department declaration /
  // lower-division prerequisites; the ASSIST "required for admission"
  // subset is not yet confirmed, so verified:false. Engineering Physics,
  // Environmental Engineering Science and Nuclear Engineering remain
  // needs_source_check (ASSIST agreement not yet transcribed).
  "uc-berkeley-362f972e-sociology": {
    requiredCourses: ["Sociology 1 - Introduction to Sociology", "One course in Statistics or Logic"],
    recommendedCourses: ["Sociology 5 - Evaluation of Evidence"],
    source: "https://sociology.berkeley.edu/3-requirements-how-declare-sociology"
  },
  "uc-berkeley-362f972e-media-studies": {
    requiredCourses: ["American History (post-Civil War)", "Political Science 1 - Introduction to American Politics", "One introductory Social Sciences or Humanities course", "Media Studies 10 - Introduction to Media Studies (Berkeley only; not expected before transfer)"],
    recommendedCourses: [],
    source: "https://mediastudies.ugis.berkeley.edu/prerequisites-2/"
  },
  "uc-berkeley-362f972e-energy-engineering-genuine": {
    requiredCourses: ["CHEM 1A/1AL - General Chemistry with Lab", "MATH 51 - Calculus I", "MATH 52 - Calculus II", "MATH 53 - Multivariable Calculus", "MATH 54 - Linear Algebra and Differential Equations", "PHYSICS 7A - Physics for Scientists and Engineers I", "PHYSICS 7B - Physics for Scientists and Engineers II", "Reading and Composition A", "Reading and Composition B", "One of: CHEM 1B, CHEM 3A/3AL, PHYSICS 7C"],
    recommendedCourses: ["COMPSCI 61A or ENGIN 7", "MECENG 40 or ENGIN 40", "MATH 55 - Discrete Mathematics", "One of: COMPSCI 61B, EECS 16A, EECS 16B, MATSCI 45/45L, CIVENG 11 or 70, MECENG C85/CIVENG C30"],
    source: "https://engineering.berkeley.edu/admissions/undergraduate/transfer-admissions/"
  },
  "uc-berkeley-362f972e-engineering-math-statistics-genuine": {
    requiredCourses: ["CHEM 1A/1AL - General Chemistry with Lab", "MATH 51 - Calculus I", "MATH 52 - Calculus II", "MATH 53 - Multivariable Calculus", "MATH 54 - Linear Algebra and Differential Equations", "PHYSICS 7A - Physics for Scientists and Engineers I", "PHYSICS 7B - Physics for Scientists and Engineers II", "PHYSICS 7C - Physics for Scientists and Engineers III", "Reading and Composition A", "Reading and Composition B"],
    recommendedCourses: ["Two of: CIVENG C30/MECENG C85, COMPSCI 61C, ENGIN 29, MATSCI 45/45L, MATH 55 or COMPSCI 70 or COMPSCI C8", "COMPSCI 61A or ENGIN 7", "COMPSCI 61B - Data Structures"],
    source: "https://engineering.berkeley.edu/admissions/undergraduate/transfer-admissions/"
  },
  "uc-berkeley-362f972e-political-science": {
    requiredCourses: ["Two of: Political Science 1 (American Politics), 2 (Comparative Politics), 4 (Political Theory), 5 (International Relations)"],
    recommendedCourses: [],
    source: "https://polisci.berkeley.edu/undergraduate-program/declaring-major", verified: false
  },
  "uc-berkeley-362f972e-psychology": {
    requiredCourses: ["PSYCH 1 - General Psychology", "One Biological Science course", "One Social Science course", "Two Quantitative Reasoning courses including PSYCH 101"],
    recommendedCourses: [],
    source: "https://undergraduate.catalog.berkeley.edu/programs/25780U", verified: false
  },
  "uc-berkeley-362f972e-statistics": {
    requiredCourses: ["MATH 51 - Calculus I", "MATH 52 - Calculus II", "MATH 53 - Multivariable Calculus", "MATH 54 or MATH 56 - Linear Algebra", "STAT 20 or DATA C8 - Introduction to Statistics / Foundations of Data Science"],
    recommendedCourses: [],
    source: "https://statistics.berkeley.edu/academics/undergrad/major/lower-division-requirements", verified: false
  },
  "uc-berkeley-362f972e-mathematics": {
    requiredCourses: ["MATH 51 - Calculus I", "MATH 52 - Calculus II", "MATH 53 - Multivariable Calculus", "MATH 54 or MATH 56 - Linear Algebra", "MATH 55 - Discrete Mathematics"],
    recommendedCourses: [],
    source: "https://math.berkeley.edu/undergraduate/major/pure", verified: false
  },
  "uc-berkeley-362f972e-integrative-biology": {
    requiredCourses: ["Two Math/Statistics courses from ASSIST Lists A/B/C (one per list)", "Biology 1A/1AL - General Biology with Lab", "Biology 1B - General Biology"],
    recommendedCourses: ["CHEM 1A/1AL - General Chemistry with Lab", "PHYSICS 8A or 7A - Introductory Physics"],
    source: "https://ib.berkeley.edu/node/46", verified: false
  },
  "uc-berkeley-362f972e-molecular-cell-biology": {
    requiredCourses: ["Biology 1A/1AL and 1B - General Biology", "CHEM 1A/1AL - General Chemistry with Lab", "CHEM 3A/3AL and 3B/3BL - Organic Chemistry with Lab", "Calculus (MATH 51 and 52 or approved combination)", "PHYSICS 8A and 8B - Introductory Physics (required for graduation)"],
    recommendedCourses: ["Complete the Physics sequence before transfer"],
    source: "https://mcb.berkeley.edu/undergrad/prospective-students/transfer-students/transfer", verified: false
  },
  "uc-berkeley-362f972e-english": {
    requiredCourses: ["English 45A or 45B - Literature in English", "One of: English 45A, 45B, 45C, English 90, Shakespeare"],
    recommendedCourses: [],
    source: "https://english.berkeley.edu/undergraduate/major-requirements/declaring-major", verified: false
  },
  "uc-berkeley-362f972e-history": {
    requiredCourses: ["Three lower-division History courses from three different regions", "One History elective/topic course"],
    recommendedCourses: [],
    source: "https://history.berkeley.edu/undergraduate/major/requirements", verified: false
  },
  // UC San Diego (checked 2026-12-23). Screening courses from the
  // official UCSD transfer major preparation page; all screening
  // courses C or better unless noted. Business Administration,
  // Nursing, Finance, Accounting, Marketing, Management, Civil
  // Engineering, Industrial Engineering and Information Technology
  // are not UCSD bachelor majors (official major list, 2026-12-23)
  // and are hidden via HIDDEN_NONEXISTENT_MAJORS below.
  "uc-san-diego-bc540bcb-computer-science": {"requiredCourses":["MATH 18 - Linear Algebra","MATH 20A - Calculus I for Science and Engineering","MATH 20B - Calculus II for Science and Engineering","MATH 20C - Calculus and Analytic Geometry for Science and Engineering","One of: PHYS 2A/2B/4A/4B, CHEM 6A/6AH/6B/6BH, BILD 1/2/3, BICD 100, BIMM 101/121, COGS 107A/107B/115, ESYS 101, HDS 110, SIO 126/128","CSE 11 - Introduction to Programming and Computational Problem-Solving: Accelerated Pace","CSE 12 - Basic Data Structures and Object-Oriented Design","CSE 20 - Discrete Mathematics"],"recommendedCourses":[],"source":"https://admissions.ucsd.edu/transfer/transfer-major-preparation.html"},
  "uc-san-diego-computer-science-engineering-computer-science-439fe3d8": {"requiredCourses":["MATH 18 - Linear Algebra","MATH 20A - Calculus I for Science and Engineering","MATH 20B - Calculus II for Science and Engineering","MATH 20C - Calculus and Analytic Geometry for Science and Engineering","One of: PHYS 2A/2B/4A/4B, CHEM 6A/6AH/6B/6BH, BILD 1/2/3, BICD 100, BIMM 101/121, COGS 107A/107B/115, ESYS 101, HDS 110, SIO 126/128","CSE 11 - Introduction to Programming and Computational Problem-Solving: Accelerated Pace","CSE 12 - Basic Data Structures and Object-Oriented Design","CSE 20 - Discrete Mathematics"],"recommendedCourses":[],"source":"https://admissions.ucsd.edu/transfer/transfer-major-preparation.html"},
  "uc-san-diego-computer-science-engineering-artificial-intelli-23d9ec77": {"requiredCourses":["MATH 18 - Linear Algebra","MATH 20A - Calculus I for Science and Engineering","MATH 20B - Calculus II for Science and Engineering","MATH 20C - Calculus and Analytic Geometry for Science and Engineering","One of: PHYS 2A/2B/4A/4B, CHEM 6A/6AH/6B/6BH, BILD 1/2/3, BICD 100, BIMM 101/121, COGS 107A/107B/115, ESYS 101, HDS 110, SIO 126/128","CSE 11 - Introduction to Programming and Computational Problem-Solving: Accelerated Pace","CSE 12 - Basic Data Structures and Object-Oriented Design","CSE 20 - Discrete Mathematics"],"recommendedCourses":[],"source":"https://admissions.ucsd.edu/transfer/transfer-major-preparation.html"},
  "uc-san-diego-bc540bcb-computer-engineering": {"requiredCourses":["MATH 18 - Linear Algebra","MATH 20A - Calculus I for Science and Engineering","MATH 20B - Calculus II for Science and Engineering","MATH 20C - Calculus and Analytic Geometry for Science and Engineering","MATH 20D - Introduction to Differential Equations","PHYS 2A - Physics: Mechanics","PHYS 2B - Physics: Electricity and Magnetism","PHYS 2C - Physics: Fluids, Waves, Thermodynamics, and Optics","CSE 11 - Introduction to Programming and Computational Problem-Solving: Accelerated Pace","CSE 12 - Basic Data Structures and Object-Oriented Design"],"recommendedCourses":["CSE 30 - Computer Organization and Systems Programming"],"source":"https://admissions.ucsd.edu/transfer/transfer-major-preparation.html"},
  "uc-san-diego-computer-science-engineering-computer-engineeri-4eca9590": {"requiredCourses":["MATH 18 - Linear Algebra","MATH 20A - Calculus I for Science and Engineering","MATH 20B - Calculus II for Science and Engineering","MATH 20C - Calculus and Analytic Geometry for Science and Engineering","MATH 20D - Introduction to Differential Equations","PHYS 2A - Physics: Mechanics","PHYS 2B - Physics: Electricity and Magnetism","PHYS 2C - Physics: Fluids, Waves, Thermodynamics, and Optics","CSE 11 - Introduction to Programming and Computational Problem-Solving: Accelerated Pace","CSE 12 - Basic Data Structures and Object-Oriented Design"],"recommendedCourses":["CSE 30 - Computer Organization and Systems Programming"],"source":"https://admissions.ucsd.edu/transfer/transfer-major-preparation.html"},
  "uc-san-diego-bc540bcb-data-science": {"requiredCourses":["MATH 18 - Linear Algebra","MATH 20A - Calculus I for Science and Engineering","MATH 20B - Calculus II for Science and Engineering","MATH 20C - Calculus and Analytic Geometry for Science and Engineering","Minimum of one programming course in Java, C, C++, or Python"],"recommendedCourses":["Programming course articulating to DSC 20, DSC 30, CSE 8A, or CSE 11 (ASSIST)"],"source":"https://admissions.ucsd.edu/transfer/transfer-major-preparation.html"},
  "uc-san-diego-electrical-computer-engineering-electrical-engi-51099247": {"requiredCourses":["MATH 18 - Linear Algebra","MATH 20A - Calculus I for Science and Engineering","MATH 20B - Calculus II for Science and Engineering","MATH 20C - Calculus and Analytic Geometry for Science and Engineering","MATH 20D - Introduction to Differential Equations","PHYS 2A - Physics: Mechanics","PHYS 2B - Physics: Electricity and Magnetism","PHYS 2C - Physics: Fluids, Waves, Thermodynamics, and Optics","Minimum of one programming course in Java, C, or C++"],"recommendedCourses":["CHEM 6A - General Chemistry I","Programming course articulating to CSE 8A or CSE 11 (ASSIST)"],"source":"https://admissions.ucsd.edu/transfer/transfer-major-preparation.html"},
  "uc-san-diego-electrical-computer-engineering-ee-society-4f6bed05": {"requiredCourses":["MATH 18 - Linear Algebra","MATH 20A - Calculus I for Science and Engineering","MATH 20B - Calculus II for Science and Engineering","MATH 20C - Calculus and Analytic Geometry for Science and Engineering","MATH 20D - Introduction to Differential Equations","PHYS 2A - Physics: Mechanics","PHYS 2B - Physics: Electricity and Magnetism","PHYS 2C - Physics: Fluids, Waves, Thermodynamics, and Optics","Minimum of one programming course in Java, C, or C++"],"recommendedCourses":["CHEM 6A - General Chemistry I","Programming course articulating to CSE 8A or CSE 11 (ASSIST)"],"source":"https://admissions.ucsd.edu/transfer/transfer-major-preparation.html"},
  "uc-san-diego-electrical-computer-engineering-engineering-phy-dbdac339": {"requiredCourses":["MATH 18 - Linear Algebra","MATH 20A - Calculus I for Science and Engineering","MATH 20B - Calculus II for Science and Engineering","MATH 20C - Calculus and Analytic Geometry for Science and Engineering","MATH 20D - Introduction to Differential Equations","PHYS 2A - Physics: Mechanics","PHYS 2B - Physics: Electricity and Magnetism","PHYS 2C - Physics: Fluids, Waves, Thermodynamics, and Optics","Minimum of one programming course in Java, C, or C++"],"recommendedCourses":["CHEM 6A - General Chemistry I","Programming course articulating to CSE 8A or CSE 11 (ASSIST)"],"source":"https://admissions.ucsd.edu/transfer/transfer-major-preparation.html"},
  "uc-san-diego-mechanical-aerospace-engineering-aerospace-engi-5f5111a8": {"requiredCourses":["MATH 18 - Linear Algebra","MATH 20A - Calculus I for Science and Engineering","MATH 20B - Calculus II for Science and Engineering","MATH 20C - Calculus and Analytic Geometry for Science and Engineering","MATH 20D - Introduction to Differential Equations","CHEM 6A - General Chemistry I","PHYS 2A - Physics: Mechanics","PHYS 2B - Physics: Electricity and Magnetism","PHYS 2C - Physics: Fluids, Waves, Thermodynamics, and Optics"],"recommendedCourses":["MAE 8 - MATLAB Programming for Engineering Analysis","MAE 20 - Elements of Materials Science","MAE 40 - Linear Circuits"],"source":"https://admissions.ucsd.edu/transfer/transfer-major-preparation.html"},
  "uc-san-diego-mechanical-aerospace-engineering-mechanical-eng-2638f5fd": {"requiredCourses":["MATH 18 - Linear Algebra","MATH 20A - Calculus I for Science and Engineering","MATH 20B - Calculus II for Science and Engineering","MATH 20C - Calculus and Analytic Geometry for Science and Engineering","MATH 20D - Introduction to Differential Equations","CHEM 6A - General Chemistry I","PHYS 2A - Physics: Mechanics","PHYS 2B - Physics: Electricity and Magnetism","PHYS 2C - Physics: Fluids, Waves, Thermodynamics, and Optics","PHYS 2CL - Physics Laboratory: Electricity and Magnetism"],"recommendedCourses":["MAE 8 - MATLAB Programming for Engineering Analysis"],"source":"https://admissions.ucsd.edu/transfer/transfer-major-preparation.html"},
  "uc-san-diego-bioengineering-bioengineering-8f825fea": {"requiredCourses":["MATH 20A - Calculus I for Science and Engineering","MATH 20B - Calculus II for Science and Engineering","MATH 20C - Calculus and Analytic Geometry for Science and Engineering","MATH 20D - Introduction to Differential Equations","CHEM 6A - General Chemistry I","CHEM 6B - General Chemistry II","PHYS 2A - Physics: Mechanics","PHYS 2B - Physics: Electricity and Magnetism","PHYS 2BL - Physics Laboratory: Mechanics","PHYS 2CL - Physics Laboratory: Electricity and Magnetism"],"recommendedCourses":["BILD 1 - The Cell","MAE 8 - MATLAB Programming for Engineering Analysis","MATH 18 - Linear Algebra","MATH 20E - Vector Calculus","PHYS 2C - Physics: Fluids, Waves, Thermodynamics, and Optics","CHEM 7L - General Chemistry Laboratory"],"source":"https://admissions.ucsd.edu/transfer/transfer-major-preparation.html"},
  "uc-san-diego-chemical-nanoengineering-chemical-engineering-9da2aabe": {"requiredCourses":["CHEM 6A - General Chemistry I","CHEM 6B - General Chemistry II","CHEM 6C - General Chemistry III","MATH 18 - Linear Algebra","MATH 20A - Calculus I for Science and Engineering","MATH 20B - Calculus II for Science and Engineering","MATH 20C - Calculus and Analytic Geometry for Science and Engineering","MATH 20D - Introduction to Differential Equations","PHYS 2A - Physics: Mechanics","PHYS 2B - Physics: Electricity and Magnetism","PHYS 2C - Physics: Fluids, Waves, Thermodynamics, and Optics","PHYS 2CL - Physics Laboratory: Electricity and Magnetism"],"recommendedCourses":[],"source":"https://admissions.ucsd.edu/transfer/transfer-major-preparation.html"},
  "uc-san-diego-bc540bcb-chemical-engineering-genuine": {"requiredCourses":["CHEM 6A - General Chemistry I","CHEM 6B - General Chemistry II","CHEM 6C - General Chemistry III","MATH 18 - Linear Algebra","MATH 20A - Calculus I for Science and Engineering","MATH 20B - Calculus II for Science and Engineering","MATH 20C - Calculus and Analytic Geometry for Science and Engineering","MATH 20D - Introduction to Differential Equations","PHYS 2A - Physics: Mechanics","PHYS 2B - Physics: Electricity and Magnetism","PHYS 2C - Physics: Fluids, Waves, Thermodynamics, and Optics","PHYS 2CL - Physics Laboratory: Electricity and Magnetism"],"recommendedCourses":[],"source":"https://admissions.ucsd.edu/transfer/transfer-major-preparation.html"},
  "uc-san-diego-bc540bcb-economics": {"requiredCourses":["ECON 1 - Principles of Microeconomics","ECON 3 - Principles of Macroeconomics","MATH 20A (or 10A) - Calculus I","MATH 20B (or 10B) - Calculus II","Each course C- or better; minimum 2.3 GPA in these courses"],"recommendedCourses":["MATH 20C (or 10C) - Calculus III","Math 20 series (STEM calculus) recommended"],"source":"https://admissions.ucsd.edu/transfer/transfer-major-preparation.html"},
  "uc-san-diego-bc540bcb-psychology": {"requiredCourses":["No screening courses required for transfer admission (UCSD official transfer preparation page lists no Psychology screening); major preparation recommended"],"recommendedCourses":[],"source":"https://admissions.ucsd.edu/transfer/transfer-major-preparation.html"},
  "uc-san-diego-bc540bcb-biology": {"requiredCourses":["BILD 1 - The Cell","BILD 3 - Organismic and Evolutionary Biology","CHEM 6A - General Chemistry I","CHEM 6B - General Chemistry II","CHEM 6C - General Chemistry III","CHEM 7L - General Chemistry Laboratory","MATH 10A and 10B (or MATH 20A and 20B) - Calculus I and II","Each course C- or better; minimum 2.5 GPA in these courses (Biological Sciences majors; no single Biology major)"],"recommendedCourses":[],"source":"https://admissions.ucsd.edu/transfer/transfer-major-preparation.html"},
  // UC Irvine (verified 2026-12-24): UCI Admissions transfer requirements
  // cross-checked with ASSIST 2026-2027 UCI agreements and UCI General
  // Catalogue 2026-27. Psychology excluded: UCI runs separate Psychology
  // B.A. (no required prep) and B.S. (screening) majors; site entry must
  // be split before it can be verified.
  "uc-irvine-a176fec7-computer-science": {"requiredCourses": ["Minimum cumulative GPA 3.0 and grade B or higher in each required course", "One year of programming in a single object-oriented language - Python, Java, or C++ (I&C SCI 31-32-33 equivalent; introductory CS, Visual Basic, C, and C# do not count)", "MATH 2A Single-Variable Calculus I", "MATH 2B Single-Variable Calculus II", "One additional approved Math or CS course: advanced data structures, machine organization and assembly language, software engineering, discrete mathematics, Boolean algebra, or linear algebra"], "recommendedCourses": ["Additional computer science courses aligned with the major (strongly recommended)", "Learn Java and C++ before the first quarter at UCI"], "source": "https://www.admissions.uci.edu/apply/transfer-students/requirements.php"},
  "uc-irvine-a176fec7-software-engineering": {"requiredCourses": ["Minimum cumulative GPA 3.0 and grade B or higher in each required course", "One year of programming in an object-oriented or higher-level language - Python, Java, or C++ (I&C SCI 31-32-33 equivalent; introductory CS does not count)", "MATH 2A Single-Variable Calculus I", "MATH 2B Single-Variable Calculus II", "One additional approved Math or CS course (e.g. software engineering, discrete mathematics, Boolean algebra, linear algebra, advanced data structures)"], "recommendedCourses": ["Additional computer science courses aligned with the major (strongly recommended)"], "source": "https://www.admissions.uci.edu/apply/transfer-students/requirements.php"},
  "uc-irvine-a176fec7-data-science": {"requiredCourses": ["Minimum cumulative GPA 3.0 and grade B or higher in each required course", "One year of programming in a single object-oriented language - Python, Java, or C++ (I&C SCI 31-32-33 equivalent; introductory CS does not count)", "MATH 2A Single-Variable Calculus I", "MATH 2B Single-Variable Calculus II", "STATS 7 Basic Statistics (or equivalent)", "One additional approved Math or CS course: advanced data structures, machine organization and assembly language, software engineering, discrete mathematics, Boolean algebra, linear algebra, or multivariable calculus"], "recommendedCourses": ["Additional computer science and statistics courses aligned with the major (strongly recommended)"], "source": "https://www.admissions.uci.edu/apply/transfer-students/requirements.php"},
  "uc-irvine-a176fec7-business-administration": {"requiredCourses": ["Minimum cumulative UC-transferable GPA 3.0", "MATH 2A Single-Variable Calculus I", "MATH 2B Single-Variable Calculus II", "ECON 20A Basic Economics I (microeconomics) or MGMT 4A", "ECON 20B Basic Economics II (macroeconomics) or MGMT 4B", "MGMT 7 Statistics for Business Decision Making", "MGMT 30A Principles of Accounting I", "MGMT 30B Principles of Accounting II"], "recommendedCourses": ["MGMT 1 Introduction to Business and Management (may be completed at UCI)"], "source": "https://www.admissions.uci.edu/apply/transfer-students/requirements.php"},
  "uc-irvine-a176fec7-business-information-management": {"requiredCourses": ["Minimum cumulative UC-transferable GPA 3.0 and grade B or higher in each required course", "One year of programming in a single object-oriented language - Python, Java, or C++ (I&C SCI 31-32-33 equivalent; introductory CS does not count)", "MATH 2A Single-Variable Calculus I", "MATH 2B Single-Variable Calculus II", "ECON 20A Basic Economics I (microeconomics)", "ECON 20B Basic Economics II (macroeconomics)", "MGMT 30A Principles of Accounting I", "MGMT 30B Principles of Accounting II"], "recommendedCourses": ["Additional computer science courses aligned with the major (strongly recommended)", "Learn Java before the first quarter at UCI"], "source": "https://www.admissions.uci.edu/apply/transfer-students/requirements.php"},
  "uc-irvine-a176fec7-economics": {"requiredCourses": ["Minimum cumulative UC-transferable GPA 2.8 and grade B or higher in each required course", "ECON 20A Basic Economics I (microeconomics)", "ECON 20B Basic Economics II (macroeconomics)", "MATH 2A Single-Variable Calculus I", "MATH 2B Single-Variable Calculus II"], "recommendedCourses": ["I&C SCI 31 Introduction to Programming (or equivalent programming course)", "ECON 15A-15B Probability and Statistics in Economics"], "source": "https://www.admissions.uci.edu/apply/transfer-students/requirements.php"},
  "uc-irvine-computer-engineering-2441ac36": {"requiredCourses": ["Minimum cumulative UC-transferable GPA 3.0, grade C or better in each required course, and 3.0 GPA across required courses", "MATH 2A Single-Variable Calculus I", "MATH 2B Single-Variable Calculus II", "MATH 2D Multivariable Calculus I", "MATH 3D Elementary Differential Equations", "MATH 3A Introduction to Linear Algebra", "PHYSICS 7C Classical Physics with PHYSICS 7LC laboratory", "PHYSICS 7D Classical Physics with PHYSICS 7LD laboratory", "PHYSICS 7E Classical Physics", "One programming course (EECS 12 Introduction to Programming equivalent)", "EECS 70A Network Analysis I (circuit analysis)"], "recommendedCourses": ["Second programming course (programming concepts and methodology II)", "Computer architecture", "Digital systems and digital logic with laboratory"], "source": "https://www.admissions.uci.edu/apply/transfer-students/requirements.php"},
  "uc-irvine-electrical-engineering-1fd9f686": {"requiredCourses": ["Minimum cumulative UC-transferable GPA 3.0, grade C or better in each required course, and 3.0 GPA across required courses", "MATH 2A Single-Variable Calculus I", "MATH 2B Single-Variable Calculus II", "MATH 2D Multivariable Calculus I", "MATH 3D Elementary Differential Equations", "MATH 3A Introduction to Linear Algebra", "PHYSICS 7C Classical Physics with PHYSICS 7LC laboratory", "PHYSICS 7D Classical Physics with PHYSICS 7LD laboratory", "PHYSICS 7E Classical Physics", "EECS 10 Computational Methods in Electrical and Computer Engineering (or equivalent programming course)", "EECS 70A Network Analysis I (circuit analysis)"], "recommendedCourses": ["EECS 70LA Network Analysis I Laboratory (needed to graduate in two years)", "PHYSICS 51A Modern Physics", "CHEM 1A General Chemistry"], "source": "https://www.admissions.uci.edu/apply/transfer-students/requirements.php"},
  "uc-irvine-mechanical-engineering-96fc08c3": {"requiredCourses": ["Minimum cumulative UC-transferable GPA 3.0, grade C or better in each required course, and 3.0 GPA across required courses", "MATH 2A Single-Variable Calculus I", "MATH 2B Single-Variable Calculus II", "MATH 2D Multivariable Calculus I", "MATH 3D Elementary Differential Equations", "MATH 3A Introduction to Linear Algebra", "PHYSICS 7C Classical Physics with PHYSICS 7LC laboratory", "PHYSICS 7D Classical Physics with PHYSICS 7LD laboratory", "PHYSICS 7E Classical Physics", "CHEM 1A General Chemistry or ENGR 1A General Chemistry for Engineers", "ENGRMAE 10 Introduction to Engineering Computations (MATLAB programming preferred)"], "recommendedCourses": ["ENGRMAE 30 Statics (needed to graduate in two years)", "ENGRMAE 52 Computer-Aided Design (needed to graduate in two years)", "ENGRMAE 60 Electric Circuits (needed to graduate in two years)"], "source": "https://www.admissions.uci.edu/apply/transfer-students/requirements.php"},
  "uc-irvine-civil-engineering-ab506321": {"requiredCourses": ["Minimum cumulative UC-transferable GPA 3.0, grade C or better in each required course, and 3.0 GPA across required courses", "MATH 2A Single-Variable Calculus I", "MATH 2B Single-Variable Calculus II", "MATH 2D Multivariable Calculus I", "MATH 3D Elementary Differential Equations", "MATH 3A Introduction to Linear Algebra", "PHYSICS 7C Classical Physics with PHYSICS 7LC laboratory", "PHYSICS 7D Classical Physics with PHYSICS 7LD laboratory", "CHEM 1A General Chemistry", "CHEM 1B General Chemistry", "CHEM 1C General Chemistry with CHEM 1LC laboratory", "ENGRCEE 20 Engineering Problem Solving (MATLAB programming preferred)"], "recommendedCourses": ["ENGRCEE 11 Methods II: Probability and Statistics (needed to graduate in two years)", "ENGRCEE 30 Statics (needed to graduate in two years)", "ENGRCEE 81A Civil Engineering Practicum I / engineering graphics (needed to graduate in two years)"], "source": "https://www.admissions.uci.edu/apply/transfer-students/requirements.php"},
  "uc-irvine-chemical-engineering-e6ee776d": {"requiredCourses": ["Minimum cumulative UC-transferable GPA 3.0, grade C or better in each required course, and 3.0 GPA across required courses", "MATH 2A Single-Variable Calculus I", "MATH 2B Single-Variable Calculus II", "MATH 2D Multivariable Calculus I", "MATH 3D Elementary Differential Equations", "MATH 3A Introduction to Linear Algebra", "PHYSICS 7C Classical Physics with PHYSICS 7LC laboratory", "PHYSICS 7D Classical Physics with PHYSICS 7LD laboratory", "CHEM 1A General Chemistry", "CHEM 1B General Chemistry", "CHEM 1C General Chemistry with CHEM 1LC laboratory", "One introductory programming course (MATLAB preferred)"], "recommendedCourses": ["CHEM 51A-51B-51C Organic Chemistry with CHEM 51LB-51LC laboratories (highly recommended; listed as required in the UCI Catalogue)", "ENGR 54 Principles of Materials Science and Engineering"], "source": "https://www.admissions.uci.edu/apply/transfer-students/requirements.php"},
  "uc-irvine-biomedical-engineering-d199095a": {"requiredCourses": ["Minimum cumulative UC-transferable GPA 3.0, grade C or better in each required course, and 3.0 GPA across required courses", "MATH 2A Single-Variable Calculus I", "MATH 2B Single-Variable Calculus II", "MATH 2D Multivariable Calculus I", "MATH 3D Elementary Differential Equations", "MATH 3A Introduction to Linear Algebra", "PHYSICS 7C Classical Physics with PHYSICS 7LC laboratory", "PHYSICS 7D Classical Physics with PHYSICS 7LD laboratory", "PHYSICS 7E Classical Physics", "CHEM 1A General Chemistry", "CHEM 1B General Chemistry", "CHEM 1C General Chemistry with CHEM 1LC laboratory", "BME 60B Engineering Analysis/Design: Data Analysis (MATLAB programming preferred)"], "recommendedCourses": ["BME 60C Engineering Analysis/Design: Computer-Aided Design (needed to graduate in two years)", "Introductory statistics"], "source": "https://www.admissions.uci.edu/apply/transfer-students/requirements.php"},
  "uc-irvine-aerospace-engineering-6ae61eb9": {"requiredCourses": ["Minimum cumulative UC-transferable GPA 3.0, grade C or better in each required course, and 3.0 GPA across required courses", "MATH 2A Single-Variable Calculus I", "MATH 2B Single-Variable Calculus II", "MATH 2D Multivariable Calculus I", "MATH 3D Elementary Differential Equations", "MATH 3A Introduction to Linear Algebra", "PHYSICS 7C Classical Physics with PHYSICS 7LC laboratory", "PHYSICS 7D Classical Physics with PHYSICS 7LD laboratory", "PHYSICS 7E Classical Physics", "CHEM 1A General Chemistry or ENGR 1A General Chemistry for Engineers", "ENGRMAE 10 Introduction to Engineering Computations (MATLAB programming preferred)"], "recommendedCourses": ["ENGRMAE 30 Statics", "ENGRMAE 60 Electric Circuits", "ENGR 54 Principles of Materials Science and Engineering"], "source": "https://www.admissions.uci.edu/apply/transfer-students/requirements.php"},
  "uc-irvine-computer-science-engineering-38e8fd1f": {"requiredCourses": ["Minimum cumulative GPA 3.0 and grade B or higher in each required course", "One year of programming in a single object-oriented language - Python, Java, or C++ (I&C SCI 31-32-33 equivalent; introductory CS does not count)", "MATH 2A Single-Variable Calculus I", "MATH 2B Single-Variable Calculus II", "PHYSICS 7C Classical Physics with PHYSICS 7LC laboratory", "PHYSICS 7D Classical Physics with PHYSICS 7LD laboratory (one year of calculus-based physics: mechanics, electricity, and magnetism)", "One additional approved Math, science, or CSE course: advanced data structures, software engineering, discrete mathematics, Boolean algebra, linear algebra, or multivariable calculus"], "recommendedCourses": ["Additional computer science courses aligned with the major (strongly recommended)", "Learn Java and C++ before the first quarter at UCI"], "source": "https://www.admissions.uci.edu/apply/transfer-students/requirements.php"},
  // Georgia Tech (verified 2026-12-25): official Course Requirements by
  // Major table (admission.gatech.edu). All majors require English
  // Composition I/II and Calculus I; additions per major below. Data
  // Science, Chemical Engineering (duplicate of Chemical and Biomolecular
  // Engineering), Applied Mathematics (concentration only) and Technical
  // Communication are not Georgia Tech bachelor majors (official degree
  // list checked 2026-12-25) and are hidden via HIDDEN_NONEXISTENT_MAJORS.
  "georgia-tech-computer-science-2469aec6": {"requiredCourses":["Minimum transfer GPA 3.3 (College of Computing); all required courses C or better, completed by the course-requirement deadline; minimum 30 semester hours","English Composition I (ENGL 1101)","English Composition II (ENGL 1102)","Calculus I (MATH 1551)","Calculus II (MATH 1552)","Lab Science Sequence I with Lab (two-course sequence required; e.g. Physics I & II; min. 4 semester hours)","Lab Science Sequence II with Lab (two-course sequence required; e.g. Physics I & II; min. 4 semester hours)","Computer Science (CS 1301 or CS 1371)"],"recommendedCourses":[],"source":"https://admission.gatech.edu/transfer/course-requirements-major"},
  "georgia-tech-computer-engineering-4b153edc": {"requiredCourses":["Minimum transfer GPA 3.3 (College of Computing); all required courses C or better, completed by the course-requirement deadline; minimum 30 semester hours","English Composition I (ENGL 1101)","English Composition II (ENGL 1102)","Calculus I (MATH 1551)","Calculus II (MATH 1552)","General Chemistry I with Lab (CHEM 1211K or CHEM 1310)","Physics I with Lab (PHYS 2211)","Computer Science (CS 1301 or CS 1371)"],"recommendedCourses":[],"source":"https://admission.gatech.edu/transfer/course-requirements-major"},
  "georgia-tech-electrical-engineering-801d7071": {"requiredCourses":["Minimum transfer GPA 3.3 (College of Engineering); all required courses C or better, completed by the course-requirement deadline; minimum 30 semester hours","English Composition I (ENGL 1101)","English Composition II (ENGL 1102)","Calculus I (MATH 1551)","Calculus II (MATH 1552)","General Chemistry I with Lab (CHEM 1211K or CHEM 1310)","Physics I with Lab (PHYS 2211)","Computer Science (CS 1301 or CS 1371)"],"recommendedCourses":[],"source":"https://admission.gatech.edu/transfer/course-requirements-major"},
  "georgia-tech-mechanical-engineering-0dac0766": {"requiredCourses":["Minimum transfer GPA 3.3 (College of Engineering); all required courses C or better, completed by the course-requirement deadline; minimum 30 semester hours","English Composition I (ENGL 1101)","English Composition II (ENGL 1102)","Calculus I (MATH 1551)","Calculus II (MATH 1552)","General Chemistry I with Lab (CHEM 1211K or CHEM 1310)","Physics I with Lab (PHYS 2211)"],"recommendedCourses":[],"source":"https://admission.gatech.edu/transfer/course-requirements-major"},
  "georgia-tech-civil-engineering-3c9441bf": {"requiredCourses":["Minimum transfer GPA 3.3 (College of Engineering); all required courses C or better, completed by the course-requirement deadline; minimum 30 semester hours","English Composition I (ENGL 1101)","English Composition II (ENGL 1102)","Calculus I (MATH 1551)","Calculus II (MATH 1552)","General Chemistry I with Lab (CHEM 1211K or CHEM 1310)","Physics I with Lab (PHYS 2211)"],"recommendedCourses":[],"source":"https://admission.gatech.edu/transfer/course-requirements-major"},
  "georgia-tech-biomedical-engineering-7220f1db": {"requiredCourses":["Minimum transfer GPA 3.3 (College of Engineering); all required courses C or better, completed by the course-requirement deadline; minimum 30 semester hours","English Composition I (ENGL 1101)","English Composition II (ENGL 1102)","Calculus I (MATH 1551)","Calculus II (MATH 1552)","General Chemistry I with Lab (CHEM 1211K or CHEM 1310)","Physics I with Lab (PHYS 2211)"],"recommendedCourses":[],"source":"https://admission.gatech.edu/transfer/course-requirements-major"},
  "georgia-tech-aerospace-engineering-6f64a7b6": {"requiredCourses":["Minimum transfer GPA 3.3 (College of Engineering); all required courses C or better, completed by the course-requirement deadline; minimum 30 semester hours","English Composition I (ENGL 1101)","English Composition II (ENGL 1102)","Calculus I (MATH 1551)","Calculus II (MATH 1552)","General Chemistry I with Lab (CHEM 1211K or CHEM 1310)","Physics I with Lab (PHYS 2211)"],"recommendedCourses":[],"source":"https://admission.gatech.edu/transfer/course-requirements-major"},
  "georgia-tech-industrial-engineering-30503c16": {"requiredCourses":["Minimum transfer GPA 3.3 (College of Engineering); all required courses C or better, completed by the course-requirement deadline; minimum 30 semester hours","English Composition I (ENGL 1101)","English Composition II (ENGL 1102)","Calculus I (MATH 1551)","Calculus II (MATH 1552)","Physics I with Lab (PHYS 2211)","Lab Science Elective with Lab (biology, chemistry, calculus-based physics, earth & atmospheric sciences, or environmental sciences; min. 4 semester hours)"],"recommendedCourses":[],"source":"https://admission.gatech.edu/transfer/course-requirements-major"},
  "georgia-tech-materials-science-engineering-de471779": {"requiredCourses":["Minimum transfer GPA 3.3 (College of Engineering); all required courses C or better, completed by the course-requirement deadline; minimum 30 semester hours","English Composition I (ENGL 1101)","English Composition II (ENGL 1102)","Calculus I (MATH 1551)","Calculus II (MATH 1552)","General Chemistry I with Lab (CHEM 1211K or CHEM 1310)","Physics I with Lab (PHYS 2211)"],"recommendedCourses":[],"source":"https://admission.gatech.edu/transfer/course-requirements-major"},
  "georgia-tech-environmental-engineering-a98134f9": {"requiredCourses":["Minimum transfer GPA 3.3 (College of Engineering); all required courses C or better, completed by the course-requirement deadline; minimum 30 semester hours","English Composition I (ENGL 1101)","English Composition II (ENGL 1102)","Calculus I (MATH 1551)","Calculus II (MATH 1552)","General Chemistry I with Lab (CHEM 1211K or CHEM 1310)","Physics I with Lab (PHYS 2211)"],"recommendedCourses":[],"source":"https://admission.gatech.edu/transfer/course-requirements-major"},
  "georgia-tech-776cb90e-physics-genuine": {"requiredCourses":["Minimum transfer GPA 3.0 (College of Sciences); all required courses C or better, completed by the course-requirement deadline; minimum 30 semester hours","English Composition I (ENGL 1101)","English Composition II (ENGL 1102)","Calculus I (MATH 1551)","Calculus II (MATH 1552)","General Chemistry I with Lab (CHEM 1211K or CHEM 1310)","Physics I with Lab (PHYS 2211)"],"recommendedCourses":[],"source":"https://admission.gatech.edu/transfer/course-requirements-major"},
  "georgia-tech-776cb90e-chemistry-genuine": {"requiredCourses":["Minimum transfer GPA 3.0 (College of Sciences); all required courses C or better, completed by the course-requirement deadline; minimum 30 semester hours","English Composition I (ENGL 1101)","English Composition II (ENGL 1102)","Calculus I (MATH 1551)","Calculus II (MATH 1552)","General Chemistry I with Lab (CHEM 1211K or CHEM 1310)","General Chemistry II with Lab (CHEM 1212)"],"recommendedCourses":[],"source":"https://admission.gatech.edu/transfer/course-requirements-major"},
  "georgia-tech-776cb90e-business-administration-genuine": {"requiredCourses":["Minimum transfer GPA 3.0 (Scheller College of Business); all required courses C or better, completed by the course-requirement deadline; minimum 30 semester hours","English Composition I (ENGL 1101)","English Composition II (ENGL 1102)","Calculus I (MATH 1551)","Calculus II (MATH 1552)","Lab Science Elective I with Lab (biology, chemistry, calculus-based physics, earth & atmospheric sciences, or environmental sciences; min. 4 semester hours)","Lab Science Elective II with Lab (sequence optional; biology, chemistry, calculus-based physics, earth & atmospheric sciences, or environmental sciences; min. 4 semester hours)"],"recommendedCourses":[],"source":"https://admission.gatech.edu/transfer/course-requirements-major"},
  "georgia-tech-776cb90e-economics-genuine": {"requiredCourses":["Minimum transfer GPA 3.0 (Ivan Allen College of Liberal Arts); all required courses C or better, completed by the course-requirement deadline; minimum 30 semester hours","English Composition I (ENGL 1101)","English Composition II (ENGL 1102)","Calculus I (MATH 1551)","Lab Science Elective I with Lab (biology, chemistry, calculus-based physics, earth & atmospheric sciences, or environmental sciences; min. 4 semester hours)","Lab Science Elective II with Lab (sequence optional; biology, chemistry, calculus-based physics, earth & atmospheric sciences, or environmental sciences; min. 4 semester hours)"],"recommendedCourses":[],"source":"https://admission.gatech.edu/transfer/course-requirements-major"},
  "georgia-tech-chemical-biomolecular-engineering-1cc43832": {"requiredCourses":["Minimum transfer GPA 3.3 (College of Engineering); all required courses C or better, completed by the course-requirement deadline; minimum 30 semester hours","English Composition I (ENGL 1101)","English Composition II (ENGL 1102)","Calculus I (MATH 1551)","Calculus II (MATH 1552)","General Chemistry I with Lab (CHEM 1211K or CHEM 1310)","Physics I with Lab (PHYS 2211)"],"recommendedCourses":[],"source":"https://admission.gatech.edu/transfer/course-requirements-major"},
  "georgia-tech-nuclear-radiological-engineering-84f0c1cf": {"requiredCourses":["Minimum transfer GPA 3.3 (College of Engineering); all required courses C or better, completed by the course-requirement deadline; minimum 30 semester hours","English Composition I (ENGL 1101)","English Composition II (ENGL 1102)","Calculus I (MATH 1551)","Calculus II (MATH 1552)","General Chemistry I with Lab (CHEM 1211K or CHEM 1310)","Physics I with Lab (PHYS 2211)"],"recommendedCourses":[],"source":"https://admission.gatech.edu/transfer/course-requirements-major"}
};

// Majors confirmed not offered as bachelor degrees at that school
// (UCSD official major list 2026-12-23; UCI General Catalogue 2026-27
// checked 2026-12-24: Information Technology, Industrial Engineering,
// Finance, Marketing, Communications, International Relations, Biology,
// Biochemistry are not UCI bachelor majors, Accounting/Management/
// Statistics are minors only); never shown as selectable.
const HIDDEN_NONEXISTENT_MAJORS = new Set(["uc-san-diego-bc540bcb-business-administration","uc-san-diego-bc540bcb-nursing-genuine","uc-san-diego-bc540bcb-finance-genuine","uc-san-diego-bc540bcb-accounting-genuine","uc-san-diego-bc540bcb-marketing-genuine","uc-san-diego-bc540bcb-management-genuine","uc-san-diego-bc540bcb-civil-engineering-genuine","uc-san-diego-bc540bcb-industrial-engineering-genuine","uc-san-diego-bc540bcb-information-technology-genuine","uc-irvine-a176fec7-information-technology-genuine","uc-irvine-a176fec7-industrial-engineering-genuine","uc-irvine-a176fec7-finance-genuine","uc-irvine-a176fec7-accounting-genuine","uc-irvine-a176fec7-marketing-genuine","uc-irvine-a176fec7-management-genuine","uc-irvine-a176fec7-communications-genuine","uc-irvine-a176fec7-international-relations-genuine","uc-irvine-a176fec7-biology-genuine","uc-irvine-a176fec7-biochemistry-genuine","uc-irvine-a176fec7-statistics-genuine","georgia-tech-776cb90e-data-science-genuine","georgia-tech-776cb90e-chemical-engineering-genuine","georgia-tech-776cb90e-applied-mathematics-genuine","georgia-tech-776cb90e-technical-communication-genuine"]);

/* ---------- language ---------- */
const LANGS = ["ko", "en", "zh"];
function detectLang() {
  const q = new URLSearchParams(location.search).get("lang");
  if (LANGS.includes(q)) return q;
  try {
    const saved = localStorage.getItem("tc_lang");
    if (LANGS.includes(saved)) return saved;
  } catch (e) { /* storage unavailable */ }
  const nav = (navigator.language || "en").toLowerCase();
  if (nav.startsWith("ko")) return "ko";
  if (nav.startsWith("zh")) return "zh";
  return "en";
}
let lang = detectLang();
function t(key, vars) {
  let s = (I18N[lang] && I18N[lang][key]) || I18N.en[key] || key;
  if (vars) for (const k in vars) s = s.split("{" + k + "}").join(String(vars[k]));
  return s;
}
function esc(v) {
  return String(v ?? "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;").replace(/'/g, "&#39;");
}


/* ---------- P0 analytics (GA4 via dataLayer) ----------
   Never sends email, exact GPA, or course lists. GPA is already a range
   bucket in state. UTM values are attached to every event. */
const UTM = (() => {
  const q = new URLSearchParams(location.search);
  const out = {};
  for (const k of ["utm_source", "utm_medium", "utm_campaign"]) {
    let v = q.get(k);
    try {
      if (v) sessionStorage.setItem("tc_" + k, v);
      else v = sessionStorage.getItem("tc_" + k);
    } catch (e) { /* storage unavailable */ }
    if (v) out[k] = String(v).slice(0, 80);
  }
  return out;
})();
const trackedOnce = new Set();
function track(eventName, params) {
  const payload = Object.assign({ event: eventName }, UTM, params || {});
  try {
    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push(payload);
    if (typeof window.gtag === "function") window.gtag("event", eventName, payload);
  } catch (e) { /* analytics must never break the app */ }
}
function trackOnce(key, eventName, params) {
  if (trackedOnce.has(key)) return;
  trackedOnce.add(key);
  track(eventName, params);
}
/* Deep-link target (?school=&major=): goal chip only, no personal data. */
let pendingTarget = null; /* {schoolId, majorId, schoolName, majorName, verified} */
const DEEP_LINK_PARAMS = (() => {
  const q = new URLSearchParams(location.search);
  return { school: q.get("school"), major: q.get("major") };
})();
function slugifyName(s) {
  return String(s || "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");
}
function resolveDeepLink() {
  if (!DEEP_LINK_PARAMS.school || pendingTarget) return;
  const wantSchool = slugifyName(DEEP_LINK_PARAMS.school);
  const school = schools().find((s) =>
    s.id === DEEP_LINK_PARAMS.school || slugifyName(s.name) === wantSchool ||
    s.id.replace(/-[0-9a-f]{8}$/, "") === wantSchool);
  if (!school) { track("deeplink_invalid", { school_param: wantSchool.slice(0, 60) }); return; }
  let major = null;
  if (DEEP_LINK_PARAMS.major) {
    const wantMajor = slugifyName(DEEP_LINK_PARAMS.major);
    major = visibleMajors(school).find((m) =>
      m.id === DEEP_LINK_PARAMS.major || slugifyName(m.name) === wantMajor ||
      m.id.slice(school.id.length + 1) === wantMajor);
    if (!major) track("deeplink_invalid", { school_param: wantSchool.slice(0, 60), major_param: wantMajor.slice(0, 60) });
  }
  pendingTarget = {
    schoolId: school.id, majorId: major ? major.id : null,
    schoolName: school.name, majorName: major ? major.name : null,
    verified: major ? isVerifiedMajor(major.id) : null
  };
  track("deeplink_landing", {
    school_id: school.id, major_id: major ? major.id : "",
    verified: major ? String(isVerifiedMajor(major.id)) : "unknown"
  });
  if (parseRoute().name === "home") render();
}

/* ---------- verified metadata ---------- */
/* Verification dates per school batch, from the override comments above:
   UCLA 2026-12-21, UC Berkeley 2026-12-22, UC San Diego 2026-12-23,
   UC Irvine 2026-12-24, Georgia Tech 2026-12-25. */
const VERIFIED_DATES = [
  [/^ucla-/, "2026-12-21"],
  [/^uc-berkeley-/, "2026-12-22"],
  [/^uc-san-diego-/, "2026-12-23"],
  [/^uc-irvine-/, "2026-12-24"],
  [/^georgia-tech-/, "2026-12-25"]
];
function verifiedDateFor(majorId) {
  for (const [re, d] of VERIFIED_DATES) if (re.test(majorId)) return d;
  return null;
}
function isVerifiedMajor(majorId) {
  const ov = VERIFIED_REQUIREMENT_OVERRIDES[majorId];
  return !!ov && ov.verified !== false;
}

/* ---------- state ---------- */
const FREE_TARGET_LIMIT = 3;
const state = {
  from: null,            // 'cc' | '4yr' | 'kr' | 'other'
  gpa: null,             // range label key value, e.g. '3.5-3.8' | 'none'
  schoolId: null,
  majorId: null,
  takenRaw: new Set(),   // raw course strings the user checked
  targets: [],           // [{schoolId, majorId, planned:[raw,...]}]
  currentTarget: -1,
  exploreSchoolId: null,
  exploreMajorId: null
};
/* Saved inputs from a previous visit are kept as a snapshot only.
   The active state always starts empty — nothing pre-filled, no result —
   and the snapshot is applied solely when the user explicitly taps
   "resume" on the home screen. */
let savedSnapshot = null;
function snapshotOfState() {
  return {
    from: state.from, gpa: state.gpa, schoolId: state.schoolId, majorId: state.majorId,
    takenRaw: [...state.takenRaw], targets: state.targets, currentTarget: state.currentTarget
  };
}
function snapshotHasData(snap) {
  return !!snap && !!(snap.from || snap.gpa || snap.schoolId || snap.majorId ||
    (Array.isArray(snap.takenRaw) && snap.takenRaw.length) ||
    (Array.isArray(snap.targets) && snap.targets.length));
}
function saveState() {
  savedSnapshot = snapshotOfState();
  try {
    localStorage.setItem("tc_state_v2", JSON.stringify(savedSnapshot));
    localStorage.setItem("tc_lang", lang);
  } catch (e) { /* storage unavailable */ }
}
function loadState() {
  try {
    const raw = localStorage.getItem("tc_state_v2");
    if (!raw) return;
    const snap = JSON.parse(raw);
    if (snapshotHasData(snap)) savedSnapshot = snap;
  } catch (e) { /* corrupted state: start fresh */ }
}
function resetDiagnosis() {
  state.from = null; state.gpa = null;
  state.schoolId = null; state.majorId = null;
  state.takenRaw = new Set();
  state.targets = []; state.currentTarget = -1;
  state.exploreSchoolId = null; state.exploreMajorId = null;
  savedSnapshot = null;
  try {
    localStorage.removeItem("tc_state_v2");
    localStorage.setItem("tc_lang", lang);
  } catch (e) { /* storage unavailable */ }
}
function resumeDiagnosis() {
  if (!snapshotHasData(savedSnapshot)) return "q1";
  const snap = savedSnapshot;
  state.from = snap.from || null;
  state.gpa = snap.gpa || null;
  state.schoolId = snap.schoolId || null;
  state.majorId = snap.majorId || null;
  state.takenRaw = new Set(Array.isArray(snap.takenRaw) ? snap.takenRaw : []);
  state.targets = Array.isArray(snap.targets) ? snap.targets : [];
  state.currentTarget = typeof snap.currentTarget === "number" ? snap.currentTarget : -1;
  if (state.targets.length) {
    if (state.currentTarget < 0 || state.currentTarget >= state.targets.length) state.currentTarget = 0;
    const target = state.targets[state.currentTarget];
    state.schoolId = target.schoolId; state.majorId = target.majorId;
    return "result";
  }
  if (!state.from) return "q1";
  if (!state.schoolId) return "q2";
  if (!state.majorId) return "q3";
  if (!state.gpa) return "q4";
  return "q5";
}

/* ---------- lazy data loading ---------- */
let dataPromise = null;
function loadScript(src) {
  return new Promise((resolve, reject) => {
    const el = document.createElement("script");
    el.src = src;
    el.onload = resolve;
    el.onerror = () => reject(new Error("failed: " + src));
    document.head.appendChild(el);
  });
}
function ensureData() {
  if (window.transferDatabase && window.courseCatalog) return Promise.resolve();
  if (!dataPromise) {
    dataPromise = Promise.all([
      loadScript("./transfer-data.js?v=20261218"),
      loadScript("./course-catalog.js?v=20261216"),
      loadScript("./transfer-stats.js?v=20261225")
    ]).catch((err) => { dataPromise = null; throw err; });
  }
  return dataPromise;
}
function preloadDataIdle() {
  const run = () => ensureData().catch(() => { /* surfaced when user actually needs it */ });
  if ("requestIdleCallback" in window) requestIdleCallback(run, { timeout: 4000 });
  else setTimeout(run, 2500);
}

/* ---------- data access ---------- */
function schools() { return (window.transferDatabase && window.transferDatabase.schools) || []; }
function schoolById(id) { return schools().find((s) => s.id === id) || null; }
function visibleMajors(school) {
  return (school.majors || []).filter((m) => !HIDDEN_NONEXISTENT_MAJORS.has(m.id));
}
function verifiedMajorCount(school) {
  return visibleMajors(school).filter((m) => isVerifiedMajor(m.id)).length;
}
function sortedSchools() {
  return [...schools()].sort((a, b) => {
    const va = verifiedMajorCount(a) > 0 ? 0 : 1;
    const vb = verifiedMajorCount(b) > 0 ? 0 : 1;
    if (va !== vb) return va - vb;
    return a.name.localeCompare(b.name);
  });
}

const PLACEHOLDER_RE = /holistic|지정되지|not specified|공식 필수|미게시|no explicit prerequisite/i;
const CONDITION_RE = /(minimum|최소).{0,30}(gpa|학점|credit|semester|quarter)|gpa.{0,20}(minimum|이상|or better|required)|each course .{0,12}or better|all (required )?courses .{0,20}or better|no screening courses|no (specific )?prerequisite courses (are )?required|completed by the .* deadline|minimum \d+ (semester|quarter|transferable)|c-? or better/i;

function splitRequirements(lines) {
  const courses = [], conditions = [];
  for (const raw of lines || []) {
    const line = String(raw || "").trim();
    if (!line) continue;
    if (CONDITION_RE.test(line)) conditions.push(line);
    else courses.push(line);
  }
  return { courses, conditions };
}

/* Resolve a major into displayable requirement data.
   Returns null when the major is hidden/nonexistent. */
function resolveProgram(schoolId, majorId) {
  const school = schoolById(schoolId);
  if (!school || HIDDEN_NONEXISTENT_MAJORS.has(majorId)) return null;
  const major = visibleMajors(school).find((m) => m.id === majorId);
  if (!major) return null;
  const override = VERIFIED_REQUIREMENT_OVERRIDES[majorId];
  let required = [], recommended = [], source = null, verified = false;
  if (override) {
    required = override.requiredCourses || [];
    recommended = override.recommendedCourses || [];
    source = override.source || null;
    verified = override.verified !== false;
  } else {
    const reqText = (major.requiredCourses || []).join(" ");
    if (reqText && !PLACEHOLDER_RE.test(reqText)) {
      required = major.requiredCourses || [];
      const recText = (major.recommendedCourses || []).join(" ");
      recommended = PLACEHOLDER_RE.test(recText) ? [] : (major.recommendedCourses || []);
    }
    const src = major.officialSourceUrl || "";
    source = src && !src.includes("admissions.university") ? src : null;
    verified = false; /* raw-data confidence alone never earns the badge */
  }
  const req = splitRequirements(required);
  const rec = splitRequirements(recommended);
  const hasCourseData = req.courses.length > 0 || rec.courses.length > 0;
  return {
    school, major, verified,
    verifiedDate: verified ? verifiedDateFor(majorId) : null,
    source,
    requiredCourses: req.courses,
    recommendedCourses: rec.courses,
    conditions: [...req.conditions, ...rec.conditions],
    hasCourseData,
    /* Verified with only conditions (e.g. no screening courses) is still data. */
    hasData: hasCourseData || (verified && req.conditions.length > 0)
  };
}

/* ---------- course matching (canonical catalog) ---------- */
function normalizeText(v) { return String(v || "").toLowerCase().replace(/\s+/g, " ").trim(); }
function patternMatches(text, pattern) {
  if (!pattern) return false;
  if (pattern.startsWith("\\b") || pattern.startsWith("/")) {
    try {
      const body = pattern.startsWith("/") ? pattern.replace(/^\/|\/[a-z]*$/g, "") : pattern;
      return new RegExp(body, "i").test(text);
    } catch (e) { return false; }
  }
  const haystack = normalizeText(text);
  const needle = normalizeText(pattern);
  const escaped = needle.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  let re = escaped;
  if (/^[a-z0-9_]/.test(needle)) re = "\\b" + re;
  if (/[a-z0-9_]$/.test(needle)) re = re + "\\b";
  try { return new RegExp(re, "i").test(haystack); }
  catch (e) { return haystack.includes(needle); }
}
/* Catalog ids for a requirement string. Within one category keep only the
   highest level, so "English Composition 2" is not satisfied by Comp 1,
   while "Linear Algebra or Differential Equations" keeps both options. */
function canonicalIds(rawCourse) {
  const catalog = window.courseCatalog || [];
  const matches = catalog.filter((c) => (c.patterns || []).some((p) => patternMatches(rawCourse, p)));
  const byCategory = new Map();
  for (const c of matches) {
    const cur = byCategory.get(c.category);
    if (!cur || c.level > cur.level) byCategory.set(c.category, { level: c.level, ids: [c.id] });
    else if (c.level === cur.level && !cur.ids.includes(c.id)) cur.ids.push(c.id);
  }
  return [...byCategory.values()].flatMap((v) => v.ids);
}
function takenCatalogIds() {
  const ids = new Set();
  for (const raw of state.takenRaw) for (const id of canonicalIds(raw)) ids.add(id);
  return ids;
}
function requirementMet(rawCourse, takenIds) {
  if (state.takenRaw.has(rawCourse)) return true;
  const ids = canonicalIds(rawCourse);
  return ids.length > 0 && ids.some((id) => takenIds.has(id));
}

/* ---------- diagnosis ---------- */
function diagnose(program, plannedRaw) {
  const takenIds = takenCatalogIds();
  const planned = new Set(plannedRaw || []);
  const req = program.requiredCourses.map((raw) => ({
    raw,
    met: requirementMet(raw, takenIds),
    planned: planned.has(raw)
  }));
  const rec = program.recommendedCourses.map((raw) => ({
    raw,
    met: requirementMet(raw, takenIds),
    planned: planned.has(raw)
  }));
  const missing = req.filter((r) => !r.met);
  const missingAfterPlan = missing.filter((r) => !r.planned);
  return { required: req, recommended: rec, missing, missingAfterPlan };
}
function upsertTarget(schoolId, majorId) {
  let idx = state.targets.findIndex((x) => x.schoolId === schoolId && x.majorId === majorId);
  if (idx === -1) {
    if (state.targets.length >= FREE_TARGET_LIMIT) return -1;
    state.targets.push({ schoolId, majorId, planned: [] });
    idx = state.targets.length - 1;
  }
  state.currentTarget = idx;
  saveState();
  return idx;
}

/* ---------- roadmap ordering ---------- */
const CATEGORY_ORDER = { English: 1, Math: 2, Physics: 3, Chemistry: 4, Science: 5, Computer: 6, Engineering: 7, Business: 8, SocialSciences: 9, Humanities: 10 };
function courseSortKey(raw) {
  const catalog = window.courseCatalog || [];
  const ids = canonicalIds(raw);
  let best = null;
  for (const id of ids) {
    const c = catalog.find((x) => x.id === id);
    if (c && (!best || (CATEGORY_ORDER[c.category] ?? 99) < (CATEGORY_ORDER[best.category] ?? 99))) best = c;
  }
  if (!best) return { cat: 99, level: 99, category: "Other" };
  return { cat: CATEGORY_ORDER[best.category] ?? 99, level: best.level, category: best.category };
}
const PREREQ_CHAINS = [
  ["calc-1", "calc-2", "calc-3"],
  ["physics-1", "physics-2", "physics-3"],
  ["chem-1", "chem-2", "organic-chem"],
  ["eng-comp-1", "eng-comp-2"],
  ["biology-1", "biology-2"],
  ["intro-programming", "data-structures"],
  ["statics", "dynamics"],
  ["engineering-foundations-1", "engineering-foundations-2"]
];
function chainPosition(raw) {
  const ids = canonicalIds(raw);
  for (const chain of PREREQ_CHAINS) {
    for (let i = 0; i < chain.length; i++) {
      if (ids.includes(chain[i])) return { chain, index: i };
    }
  }
  return null;
}
function sequencePosition(raw) {
  const m = String(raw).match(/^(.*?)\b(I{1,3}|IV)\b(.*)$/);
  if (!m) return null;
  const order = { I: 0, II: 1, III: 2, IV: 3 };
  return { group: normalizeText(m[1]), index: order[m[2]] };
}
function buildRoadmap(program, plannedRaw) {
  const d = diagnose(program, plannedRaw);
  const items = [
    ...d.missing.map((r) => ({ raw: r.raw, kind: "required", planned: r.planned })),
    ...d.recommended.filter((r) => !r.met).map((r) => ({ raw: r.raw, kind: "recommended", planned: false }))
  ].map((it) => ({ ...it, key: courseSortKey(it.raw), chain: chainPosition(it.raw), seq: sequencePosition(it.raw) }));
  items.sort((a, b) =>
    (a.kind === b.kind ? 0 : a.kind === "required" ? -1 : 1) ||
    a.key.cat - b.key.cat || a.key.level - b.key.level || a.raw.localeCompare(b.raw));
  /* Greedy term assignment: capacity 4/term; explicit prerequisite chains
     (Calculus 1→2→3, Physics, Chemistry, English Comp, ...) and named
     sequences (Sequence I→II) must land in later terms. */
  const terms = [];
  const placed = [];
  for (const it of items) {
    let minTerm = it.key.level >= 4 ? 1 : 0;
    for (const p of placed) {
      if (it.chain && p.chain && p.chain.chain === it.chain.chain && p.chain.index < it.chain.index) {
        minTerm = Math.max(minTerm, p.term + 1);
      }
      if (it.seq && p.seq && p.seq.group === it.seq.group && p.seq.index < it.seq.index) {
        minTerm = Math.max(minTerm, p.term + 1);
      }
    }
    let term = minTerm;
    while (terms[term] && terms[term].length >= 4) term++;
    if (!terms[term]) terms[term] = [];
    terms[term].push(it);
    placed.push({ ...it, term });
  }
  return terms.filter((x) => x && x.length);
}

/* ---------- stats display ---------- */
function cleanStatValue(value) {
  if (value === null || value === undefined) return null;
  let s = String(value).trim();
  if (!s || /^n\/?a/i.test(s)) return null;
  if (/미공개|미게시|undisclosed|not disclosed|not published|未公开|未公布/i.test(s)) return null;
  if (lang !== "ko") {
    s = s.replace(/\([^)]*[\u3131-\uD79D][^)]*\)/g, "").replace(/[\u3131-\uD79D]+/g, "")
         .replace(/\s{2,}/g, " ").replace(/\s+([,.;])/g, "$1").trim();
    if (!s || /^n\/?a/i.test(s)) return null;
  }
  return s;
}
function statsFor(schoolId) {
  const all = window.transferStats || {};
  const stats = all[schoolId] || null;
  /* P0 trust rule: no source, no rendered claim. Residency-split admit
     rates are never rendered (unverified/template-suspect values). */
  if (!stats || !cleanStatValue(stats.source)) return null;
  return stats;
}
function waitlistHref() {
  const subject = encodeURIComponent(t("waitlist_subject"));
  const body = encodeURIComponent(t("waitlist_body"));
  return "mailto:kimhamin060307@gmail.com?subject=" + subject + "&body=" + body;
}

/* ---------- shared bits ---------- */
const app = () => document.getElementById("app");
function badgeHtml(verified) {
  return verified
    ? `<span class="badge ok">${esc(t("badge_verified"))}</span>`
    : `<span class="badge warn">${esc(t("badge_needs"))}</span>`;
}
function flowHead(step, total, chapterKey, titleHtml, subHtml, backRoute) {
  const pct = Math.round((step / total) * 100);
  return `<div class="flow-head">
    <div class="flow-nav">
      <button class="back-btn" data-action="go" data-route="${backRoute}" aria-label="${esc(t("back"))}">←</button>
      <div class="progress" role="progressbar" aria-valuenow="${step}" aria-valuemin="1" aria-valuemax="${total}"><i style="width:${pct}%"></i></div>
      <div class="step-count">${step}/${total}</div>
    </div>
    <div class="chapter">${esc(t(chapterKey))}</div>
    <h1 class="q-title">${titleHtml}</h1>
    ${subHtml ? `<p class="q-sub">${subHtml}</p>` : ""}
  </div>`;
}
function flowFoot(nextRoute, label, errorId) {
  return `<div class="flow-foot">
    <div class="flow-error" id="${errorId || "flowError"}" role="alert"></div>
    <button class="btn-primary" data-action="next" data-route="${nextRoute}">${esc(label)}</button>
  </div>`;
}
function showFlowError(message) {
  const el = document.getElementById("flowError");
  if (!el) return;
  el.textContent = message;
  el.classList.add("show");
  el.scrollIntoView({ block: "nearest", behavior: "smooth" });
}
function loadingHtml() {
  return `<div class="wrap"><p class="loading-note" role="status">${esc(t("loading_data"))}</p></div>`;
}
function dataErrorHtml(route) {
  return `<div class="wrap"><div class="empty-state" role="alert">
    <p>${esc(t("data_error"))}</p>
    <p style="margin-top:16px"><button class="btn-ghost" data-action="retry-data" data-route="${route}">${esc(t("retry"))}</button></p>
  </div></div>`;
}
const GPA_OPTIONS = ["3.8+", "3.5-3.8", "3.2-3.5", "3.2-", "none"];
function gpaLabel(v) {
  if (!v) return t("r_none");
  if (v === "none") return t("gpa_none");
  if (v === "3.8+") return "3.8+";
  if (v === "3.2-") return lang === "ko" ? "3.2 미만" : lang === "zh" ? "3.2 以下" : "Below 3.2";
  return v.replace("-", " – ");
}
function fromLabel(v) {
  return { cc: t("from_cc"), "4yr": t("from_4yr"), kr: t("from_kr"), other: t("from_other") }[v] || t("r_none");
}


/* ---------- P0 coverage preflight + waitlist ---------- */
function adjacentVerifiedMajors(school, excludeMajorId) {
  return visibleMajors(school)
    .filter((m) => m.id !== excludeMajorId && isVerifiedMajor(m.id))
    .slice(0, 5);
}
function preflightHtml(school) {
  if (!state.majorId) return "";
  const major = visibleMajors(school).find((m) => m.id === state.majorId);
  if (!major) return "";
  if (isVerifiedMajor(major.id)) {
    return `<div class="preflight ok" role="status">
      <b>✓ ${esc(t("pf_verified_title"))}</b>
      <p>${esc(t("pf_verified_body", { date: verifiedDateFor(major.id) || "" }))}</p>
    </div>`;
  }
  const adjacent = adjacentVerifiedMajors(school, major.id);
  return `<div class="preflight warn" role="status">
    <b>${esc(t("pf_unverified_title"))}</b>
    <p>${esc(t("pf_unverified_body"))}</p>
    ${adjacent.length ? `<div class="pf-adjacent"><span>${esc(t("pf_adjacent"))}</span>
      ${adjacent.map((m) => `<button class="chip" data-action="select-major" data-value="${esc(m.id)}">${esc(m.name)}</button>`).join("")}
    </div>` : ""}
    <div class="pf-alert">
      <b>${esc(t("pf_alert_title"))}</b>
      <p>${esc(t("pf_alert_body"))}</p>
      <div class="form-row">
        <label class="sr-only" for="pfEmail">${esc(t("pf_email_ph"))}</label>
        <input id="pfEmail" type="email" inputmode="email" autocomplete="email" placeholder="${esc(t("pf_email_ph"))}">
        <button class="btn-ghost" data-action="verify-alert">${esc(t("pf_alert_cta"))}</button>
      </div>
      <div class="flow-error" id="pfError" role="alert"></div>
      <div class="form-done" id="pfDone" role="status"></div>
    </div>
  </div>`;
}
function waitlistFormHtml(context) {
  const targetValue = state.schoolId
    ? ((schoolById(state.schoolId) || {}).name || "") +
      (state.majorId ? " / " + (((visibleMajors(schoolById(state.schoolId) || { majors: [] }).find((m) => m.id === state.majorId) || {}).name) || "") : "")
    : "";
  const priceOptions = ["29900", "34900", "39900", "monthly14900", "none", "skip"];
  const priceLabel = (v) => {
    if (v === "none") return t("wl_price_none");
    if (v === "skip") return t("wl_price_skip");
    const amount = v === "monthly14900" ? "14,900" : Number(v).toLocaleString("en-US");
    const suffix = v === "monthly14900" ? (lang === "ko" ? "원 / 월" : lang === "zh" ? " 韩元 / 月" : " (KRW) / month") : "";
    if (lang === "ko") return amount + "원" + (v === "monthly14900" ? " / 월" : "");
    if (lang === "zh") return amount + " 韩元" + (v === "monthly14900" ? " / 月" : "");
    return "₩" + amount + " (KRW)" + (v === "monthly14900" ? " / month" : "");
  };
  return `<div class="waitlist-form" data-context="${esc(context)}">
    <h2>${esc(t("wl_title"))}</h2>
    <p>${esc(t("wl_body"))}</p>
    <label class="form-label" for="wlEmail-${esc(context)}">${esc(t("wl_email_ph"))}</label>
    <input id="wlEmail-${esc(context)}" type="email" inputmode="email" autocomplete="email" placeholder="${esc(t("wl_email_ph"))}">
    <fieldset class="form-fieldset"><legend>${esc(t("wl_payer_q"))}</legend>
      ${[["student", "wl_payer_student"], ["parent", "wl_payer_parent"], ["other", "wl_payer_other"]].map(([v, k]) =>
        `<label class="radio-row"><input type="radio" name="wlPayer-${esc(context)}" value="${v}"> ${esc(t(k))}</label>`).join("")}
    </fieldset>
    <fieldset class="form-fieldset"><legend>${esc(t("wl_price_q"))}</legend>
      ${priceOptions.map((v) =>
        `<label class="radio-row"><input type="radio" name="wlPrice-${esc(context)}" value="${v}"> ${esc(priceLabel(v))}</label>`).join("")}
    </fieldset>
    <label class="form-label" for="wlTarget-${esc(context)}">${esc(t("wl_target_q"))}</label>
    <input id="wlTarget-${esc(context)}" type="text" value="${esc(targetValue)}" autocomplete="off">
    <div class="flow-error" id="wlError-${esc(context)}" role="alert"></div>
    <button class="btn-primary" data-action="waitlist-submit" data-value="${esc(context)}">${esc(t("wl_cta"))}</button>
    <div class="form-done" id="wlDone-${esc(context)}" role="status"></div>
  </div>`;
}
function validEmail(v) { return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(v || "").trim()); }
function demandLog(entry) {
  try {
    const key = "tc_demand_log";
    const log = JSON.parse(localStorage.getItem(key) || "[]");
    log.push(Object.assign({ at: new Date().toISOString() }, entry));
    localStorage.setItem(key, JSON.stringify(log.slice(-200)));
  } catch (e) { /* demand log is best-effort; GA event is primary */ }
}

/* ---------- home ---------- */
function screenHome() {
  const canResume = snapshotHasData(savedSnapshot);
  const actionCard = (route, titleKey, descKey) => `
        <button class="action-card" data-action="go" data-route="${route}">
          <span class="action-text"><b>${esc(t(titleKey))}</b><small>${esc(t(descKey))}</small></span>
          <span class="action-arrow" aria-hidden="true">›</span>
        </button>`;
  return `
  <div class="home-grid">
    <div>
      <div class="hero">
        <p class="eyebrow">${esc(t("home_eyebrow"))}</p>
        <h1>${t("home_h1")}</h1>
        <p class="lead">${esc(t("home_lead"))}</p>
      </div>
      <div class="cta-zone">
        ${pendingTarget ? `<div class="deeplink-chip" role="status">
          <span><b>${esc(t("dl_chip_label"))}</b> ${esc(pendingTarget.schoolName)}${pendingTarget.majorName ? " · " + esc(pendingTarget.majorName) : ""} ${pendingTarget.majorId ? badgeHtml(pendingTarget.verified) : ""}
          <small>${esc(t("dl_chip_note"))}</small></span>
          <button class="chip-clear" data-action="clear-deeplink">${esc(t("dl_chip_clear"))}</button>
        </div>` : ""}
        <button class="btn-primary" data-action="start-diagnosis">${esc(t("home_cta"))}</button>
        <p class="trust-line">${t("home_trust")}</p>
        ${canResume ? `<button class="action-card resume-card" data-action="resume-diagnosis">
          <span class="action-text"><b>${esc(t("home_resume"))}</b><small>${esc(t("home_resume_desc"))}</small></span>
          <span class="action-arrow" aria-hidden="true">›</span>
        </button>` : ""}
      </div>
    </div>
    <nav class="action-stack" aria-label="${esc(t("home_eyebrow"))}">
      ${actionCard("explore", "home_explore_link", "home_explore_desc")}
      ${actionCard("pricing", "home_pricing_link", "home_pricing_desc")}
      ${actionCard("essay", "nav_essay", "home_essay_desc")}
      ${actionCard("method", "home_method_link", "home_method_desc")}
    </nav>
  </div>
  <section class="how">
    <h2>${esc(t("how_title"))}</h2>
    <div class="how-steps">
      <div class="how-step"><span class="n">1</span><div><b>${esc(t("how1_t"))}</b><p>${esc(t("how1_d"))}</p></div></div>
      <div class="how-step"><span class="n">2</span><div><b>${esc(t("how2_t"))}</b><p>${esc(t("how2_d"))}</p></div></div>
      <div class="how-step"><span class="n">3</span><div><b>${esc(t("how3_t"))}</b><p>${esc(t("how3_d"))}</p></div></div>
    </div>
    <div class="verify-explain">${t("verify_explain")}</div>
  </section>`;
}

/* ---------- question flow ---------- */
function screenQ1() {
  const opts = [["cc", "from_cc"], ["4yr", "from_4yr"], ["kr", "from_kr"], ["other", "from_other"]];
  return `<div class="wrap flow">
    ${flowHead(1, 5, "chapter_situation", esc(t("q1_title")), esc(t("q1_sub")), "home")}
    <div class="options" role="radiogroup" aria-label="${esc(t("q1_title"))}">
      ${opts.map(([v, k]) => `<button class="opt ${state.from === v ? "selected" : ""}" role="radio" aria-checked="${state.from === v}" data-action="select-from" data-value="${v}">${esc(t(k))}<span class="check" aria-hidden="true">✓</span></button>`).join("")}
    </div>
    ${flowFoot("q2", t("next"))}
  </div>`;
}

function schoolOptionHtml(school) {
  const vc = verifiedMajorCount(school);
  const selected = state.schoolId === school.id;
  return `<button class="opt ${selected ? "selected" : ""}" role="radio" aria-checked="${selected}"
    data-action="select-school" data-value="${esc(school.id)}" data-search="${esc(school.name.toLowerCase())}">
    <span>${esc(school.name)}${vc > 0 ? `<span class="opt-sub">${esc(t("explore_verified_sub", { n: vc }))}</span>` : ""}</span>
    ${vc > 0 ? `<span class="badge ok">${esc(t("verified_majors_exist"))}</span>` : ""}<span class="check" aria-hidden="true">✓</span>
  </button>`;
}
function screenQ2() {
  return `<div class="wrap flow">
    ${flowHead(2, 5, "chapter_target", esc(t("q2_title")), esc(t("q2_sub")), "q1")}
    <div class="search-box">
      <label class="sr-only" for="schoolSearch">${esc(t("school_search_ph"))}</label>
      <input id="schoolSearch" type="search" placeholder="${esc(t("school_search_ph"))}" autocomplete="off">
    </div>
    <div class="list-scroll" id="schoolList" role="radiogroup" aria-label="${esc(t("q2_title"))}">
      ${sortedSchools().map(schoolOptionHtml).join("")}
    </div>
    <div class="empty-state" id="schoolEmpty" hidden>${esc(t("school_no_result"))}</div>
    ${flowFoot("q3", t("next"))}
  </div>`;
}

function majorOptionHtml(school, major) {
  const verified = isVerifiedMajor(major.id);
  const selected = state.majorId === major.id;
  const sub = verified
    ? t("major_verified_on", { date: verifiedDateFor(major.id) || "" })
    : t("major_needs");
  return `<button class="opt ${selected ? "selected" : ""}" role="radio" aria-checked="${selected}"
    data-action="select-major" data-value="${esc(major.id)}" data-search="${esc(major.name.toLowerCase())}">
    <span>${esc(major.name)}<span class="opt-sub">${esc(sub)}</span></span>
    ${badgeHtml(verified)}<span class="check" aria-hidden="true">✓</span>
  </button>`;
}
function sortedMajors(school) {
  return [...visibleMajors(school)].sort((a, b) => {
    const va = isVerifiedMajor(a.id) ? 0 : 1;
    const vb = isVerifiedMajor(b.id) ? 0 : 1;
    if (va !== vb) return va - vb;
    return a.name.localeCompare(b.name);
  });
}
function screenQ3() {
  const school = schoolById(state.schoolId);
  if (!school) return null;
  return `<div class="wrap flow">
    ${flowHead(3, 5, "chapter_target", esc(t("q3_title")), esc(t("q3_sub", { school: school.name })), "q2")}
    <div class="search-box">
      <label class="sr-only" for="majorSearch">${esc(t("major_search_ph"))}</label>
      <input id="majorSearch" type="search" placeholder="${esc(t("major_search_ph"))}" autocomplete="off">
    </div>
    <div class="list-scroll" id="majorList" role="radiogroup" aria-label="${esc(t("q3_title"))}">
      ${sortedMajors(school).map((m) => majorOptionHtml(school, m)).join("")}
    </div>
    <div class="empty-state" id="majorEmpty" hidden>${esc(t("major_no_result"))}</div>
    ${preflightHtml(school)}
    ${flowFoot("q4", t("next"))}
  </div>`;
}

function screenQ4() {
  return `<div class="wrap flow">
    ${flowHead(4, 5, "chapter_situation", esc(t("q4_title")), "", "q3")}
    <details class="why">
      <summary>${esc(t("gpa_why_q"))}</summary>
      <p>${esc(t("gpa_why"))}</p>
    </details>
    <div class="options" role="radiogroup" aria-label="${esc(t("q4_title"))}">
      ${GPA_OPTIONS.map((v) => `<button class="opt ${state.gpa === v ? "selected" : ""}" role="radio" aria-checked="${state.gpa === v}" data-action="select-gpa" data-value="${v}">${esc(gpaLabel(v))}<span class="check" aria-hidden="true">✓</span></button>`).join("")}
    </div>
    ${flowFoot("q5", t("next"))}
  </div>`;
}

function currentProgram() {
  if (!state.schoolId || !state.majorId) return null;
  return resolveProgram(state.schoolId, state.majorId);
}
function liveCountHtml(program) {
  if (!program || !program.hasCourseData) return "";
  const d = diagnose(program, []);
  const met = program.requiredCourses.length - d.missing.length;
  if (state.takenRaw.size === 0) return esc(t("live_none"));
  return t("live_met", { total: program.requiredCourses.length, met });
}
function screenQ5() {
  const program = currentProgram();
  if (!program) return null;
  const head = flowHead(5, 5, "chapter_courses", esc(t("q5_title")),
    esc(t("q5_sub", { school: program.school.name, major: program.major.name })), "q4");
  if (!program.hasCourseData) {
    return `<div class="wrap flow">${head}
      <div class="empty-state">
        <p><b>${esc(t("q5_no_data_title"))}</b></p>
        <p style="margin-top:8px">${esc(t("q5_no_data_body"))}</p>
        <p style="margin-top:12px">${badgeHtml(program.verified)}</p>
      </div>
      ${flowFoot("review", t("to_review"))}
    </div>`;
  }
  const seen = new Set();
  const chips = [];
  for (const raw of program.requiredCourses) if (!seen.has(raw)) { seen.add(raw); chips.push({ raw, kind: "required" }); }
  for (const raw of program.recommendedCourses) if (!seen.has(raw)) { seen.add(raw); chips.push({ raw, kind: "recommended" }); }
  const takenIds = takenCatalogIds();
  return `<div class="wrap flow">${head}
    <div class="chips" id="takenChips">
      ${chips.map(({ raw, kind }) => {
        const on = requirementMet(raw, takenIds);
        return `<button class="chip ${on ? "selected" : ""}" aria-pressed="${on}"
          data-action="chip" data-value="${encodeURIComponent(raw)}">
          <span class="chip-kind">${esc(t(kind === "required" ? "chip_required" : "chip_recommended"))}</span>${esc(raw)}
        </button>`;
      }).join("")}
    </div>
    <div class="live-count" id="liveCount" role="status">${liveCountHtml(program)}</div>
    ${flowFoot("review", t("to_review"))}
  </div>`;
}

function screenReview() {
  const program = currentProgram();
  if (!program) return null;
  const takenNames = [...state.takenRaw];
  const rows = [
    [t("r_from"), fromLabel(state.from), "q1"],
    [t("r_school"), program.school.name, "q2"],
    [t("r_major"), program.major.name, "q3"],
    [t("r_gpa"), gpaLabel(state.gpa), "q4"],
    [t("r_taken"), program.hasCourseData ? (takenNames.length ? takenNames.join(", ") : t("r_none")) : t("q5_no_data_title"), "q5"]
  ];
  return `<div class="wrap flow">
    ${flowHead(5, 5, "chapter_review", esc(t("review_title")), esc(t("review_sub")), "q5")}
    <div class="review-list">
      ${rows.map(([label, value, route]) => `<div class="review-row">
        <span class="r-label">${esc(label)}</span>
        <span class="r-value">${esc(value)}</span>
        <button data-action="go" data-route="${route}">${esc(t("edit"))}</button>
      </div>`).join("")}
    </div>
    <div class="flow-foot">
      <div class="flow-error" id="flowError" role="alert"></div>
      <button class="btn-primary" data-action="finish-review">${esc(t("review_cta"))}</button>
      <p class="trust-line">${esc(t("review_trust"))}</p>
    </div>
  </div>`;
}

/* ---------- result ---------- */
function courseRowHtml(item, kind) {
  let stateHtml, toggle = "";
  if (item.met) {
    stateHtml = `<span class="c-state ok">${esc(t("state_met"))}</span>`;
  } else if (kind === "required") {
    stateHtml = item.planned
      ? `<span class="c-state rec">${esc(t("state_planned"))}</span>`
      : `<span class="c-state miss">${esc(t("state_missing"))}</span>`;
    toggle = `<button class="plan-toggle ${item.planned ? "on" : ""}" aria-pressed="${item.planned}"
      data-action="plan" data-value="${encodeURIComponent(item.raw)}">${esc(t(item.planned ? "plan_cancel" : "plan_mark"))}</button>`;
  } else {
    stateHtml = `<span class="c-state rec">${esc(t("state_rec_missing"))}</span>`;
  }
  const why = kind === "required" ? t("why_required") : t("why_recommended");
  return `<div class="course">
    <div class="course-top"><span class="c-name">${esc(item.raw)}</span>${stateHtml}</div>
    <div class="course-bottom"><span class="c-why">${esc(why)}</span>${toggle}</div>
  </div>`;
}
function verifyCardHtml(program) {
  const vars = { school: program.school.name, major: program.major.name, date: program.verifiedDate || "" };
  if (program.verified) {
    return `<div class="verify-card">
      <div class="v-title">✓ ${esc(t("verify_ok_title", vars))}</div>
      <p>${esc(t("verify_ok_body", vars))}${program.source ? `<br><a href="${esc(program.source)}" target="_blank" rel="noopener">${esc(t("official_source"))}</a>` : ""}</p>
    </div>`;
  }
  return `<div class="verify-card warn">
    <div class="v-title">${esc(t("verify_warn_title", vars))}</div>
    <p>${esc(t("verify_warn_body", vars))}${program.source ? `<br><a href="${esc(program.source)}" target="_blank" rel="noopener">${esc(t("official_source"))}</a>` : ""}</p>
  </div>`;
}
function conditionsHtml(program) {
  if (!program.conditions.length) return "";
  return `<div class="section">
    <h2>${esc(t("sec_conditions"))}</h2>
    <p class="sec-sub">${esc(t("sec_conditions_sub"))}</p>
    <div class="course-list">
      ${program.conditions.map((c) => `<div class="course"><div class="course-top"><span class="c-name">${esc(c)}</span></div></div>`).join("")}
    </div>
  </div>`;
}
function gpaCompareHtml(program) {
  if (!state.gpa || state.gpa === "none") return "";
  const stats = statsFor(program.school.id);
  if (!stats) return "";
  const range = cleanStatValue(stats.avgGpa);
  if (!range) return "";
  const source = cleanStatValue(stats.source) || "";
  return `<div class="section">
    <h2>${esc(t("gpa_compare_title"))}</h2>
    <div class="source-box">${esc(t("gpa_compare_body", {
      mine: gpaLabel(state.gpa), school: program.school.name, range, source
    }))}</div>
  </div>`;
}
function screenResult() {
  const target = state.targets[state.currentTarget];
  if (!target) return null;
  const program = resolveProgram(target.schoolId, target.majorId);
  if (!program) return null;
  const d = diagnose(program, target.planned);
  const miss = d.missing.length;
  const noData = !program.hasData;
  let big, statusClass, statusText;
  if (noData) {
    big = esc(t("result_no_data_big")); statusClass = ""; statusText = t("status_nodata");
  } else if (miss === 0) {
    big = t("result_all_met"); statusClass = "done"; statusText = t("status_done");
  } else {
    big = t("result_missing", { n: miss }); statusClass = ""; statusText = t("status_need");
  }
  let whatif = "";
  if (!noData && program.requiredCourses.length) {
    if (miss === 0) whatif = t("whatif_all_met");
    else if (d.missingAfterPlan.length < miss) {
      whatif = t("whatif_after", { n: d.missingAfterPlan.length }) +
        (d.missingAfterPlan.length === 0 ? t("whatif_done_plan") : t("whatif_more_plan"));
    } else whatif = t("whatif_none");
  }
  const tabs = state.targets.length > 1 ? `<div class="target-tabs" role="tablist">
    ${state.targets.map((tg, i) => {
      const s = schoolById(tg.schoolId);
      return `<button class="target-tab ${i === state.currentTarget ? "active" : ""}" role="tab" aria-selected="${i === state.currentTarget}"
        data-action="target-tab" data-value="${i}">${esc(s ? s.name : tg.schoolId)}</button>`;
    }).join("")}
  </div>` : "";
  const reqSorted = [...d.required].sort((a, b) => Number(a.met) - Number(b.met));
  return `<div class="wrap">
    ${tabs}
    <div class="result-head">
      <div class="result-kicker">${esc(t("result_kicker", { school: program.school.name, major: program.major.name }))} ${badgeHtml(program.verified)}</div>
      <h1 class="result-big">${big}</h1>
      <span class="status-label ${statusClass}">${esc(statusText)}</span>
      <p class="result-limit">${esc(t(noData ? "result_limit_nodata" : "result_limit"))}</p>
    </div>
    ${verifyCardHtml(program)}
    ${program.requiredCourses.length ? `<div class="section">
      <h2>${esc(t("sec_required"))}</h2>
      <p class="sec-sub">${esc(t("sec_required_sub"))}</p>
      <div class="course-list">${reqSorted.map((r) => courseRowHtml(r, "required")).join("")}</div>
      ${whatif ? `<div class="whatif" role="status">${whatif}</div>` : ""}
    </div>` : ""}
    ${program.recommendedCourses.length ? `<div class="section">
      <h2>${esc(t("sec_recommended"))}</h2>
      <p class="sec-sub">${esc(t("sec_recommended_sub"))}</p>
      <div class="course-list">${d.recommended.map((r) => courseRowHtml(r, "recommended")).join("")}</div>
    </div>` : ""}
    ${conditionsHtml(program)}
    ${gpaCompareHtml(program)}
    <div class="section">
      <h2>${esc(t("next_title"))}</h2>
      <div class="checklist">
        <div class="check-item"><span class="box" aria-hidden="true"></span><div>${esc(t("next1_t"))}<small>${esc(t("next1_d"))}</small></div></div>
        <div class="check-item"><span class="box" aria-hidden="true"></span><div>${esc(t("next2_t"))}<small>${esc(t("next2_d"))}</small></div></div>
        <div class="check-item"><span class="box" aria-hidden="true"></span><div>${esc(t("next3_t"))}<small>${esc(t("next3_d"))}</small></div></div>
      </div>
    </div>
    <div class="section">
      <h2>${esc(t("source_title"))}</h2>
      <div class="source-box">
        ${t(program.verified ? "source_basis" : "source_basis_unverified", { school: program.school.name, major: program.major.name })}
        ${program.verified && program.verifiedDate ? `<br>${t("source_date", { date: program.verifiedDate })}` : ""}
        ${program.source ? `<br><a href="${esc(program.source)}" target="_blank" rel="noopener">${esc(program.source)}</a>` : ""}
      </div>
    </div>
    <div class="result-actions">
      ${program.hasCourseData ? `<button class="btn-primary" data-action="go" data-route="roadmap">${esc(t("act_roadmap"))}</button>` : ""}
      <button class="btn-ghost" data-action="other-school">${esc(t("act_other_school"))}</button>
      <button class="btn-ghost" data-action="explore-school" data-value="${esc(program.school.id)}">${esc(t("act_explore_major"))}</button>
    </div>
    <div class="pass-card">
      <div class="p-kicker">${esc(t("pass_kicker"))}</div>
      <h3>${esc(t("pass_title"))}</h3>
      <p>${esc(t("pass_body"))}</p>
      <div class="p-price">${t("pass_price")}</div>
      <button class="btn-primary" data-action="go" data-route="pricing">${esc(t("pass_cta"))}</button>
    </div>
    <div class="result-foot">
      ${esc(t("result_saved_note"))}<br>
      <button data-action="go" data-route="q5">${esc(t("act_redo_courses"))}</button>
    </div>
  </div>`;
}
function screenFreeLimit() {
  return `<div class="wrap">
    <div class="page-head">
      <h1>${esc(t("free_limit_title"))}</h1>
      <p>${esc(t("free_limit_body"))}</p>
    </div>
    ${waitlistFormHtml("freelimit")}
    <div class="result-actions">
      <button class="btn-ghost" data-action="go" data-route="result">${esc(t("home_resume"))}</button>
    </div>
    <div class="page-foot"></div>
  </div>`;
}

/* ---------- explore ---------- */
function screenExplore() {
  return `<div class="wrap wide">
    <div class="page-head">
      <h1>${esc(t("explore_title"))}</h1>
      <p>${esc(t("explore_sub"))}</p>
    </div>
    <div class="search-box">
      <label class="sr-only" for="exploreSearch">${esc(t("explore_search_ph"))}</label>
      <input id="exploreSearch" type="search" placeholder="${esc(t("explore_search_ph"))}" autocomplete="off">
    </div>
    <div class="school-grid" id="exploreGrid">
      ${sortedSchools().map((s) => {
        const vc = verifiedMajorCount(s);
        return `<button class="school-card" data-action="explore-school" data-value="${esc(s.id)}" data-search="${esc(s.name.toLowerCase())}">
          <span><span class="s-name">${esc(s.name)}</span>
          <span class="s-sub">${esc(vc > 0 ? t("explore_verified_sub", { n: vc }) : t("explore_no_verified_sub"))}</span></span>
          ${vc > 0 ? badgeHtml(true) : ""}
        </button>`;
      }).join("")}
    </div>
    <div class="empty-state" id="exploreEmpty" hidden>${esc(t("explore_empty"))}</div>
    <div class="page-foot"></div>
  </div>`;
}
function screenExploreSchool(schoolId) {
  const school = schoolById(schoolId);
  if (!school) return null;
  const stats = statsFor(school.id);
  const cells = [];
  if (stats) {
    const deadline = cleanStatValue(stats.deadlineFall);
    const rate = cleanStatValue(stats.rateOverall);
    const gpa = cleanStatValue(stats.avgGpa);
    const source = cleanStatValue(stats.source);
    if (deadline) cells.push([t("detail_deadline"), deadline]);
    if (rate) cells.push([t("detail_rate"), rate]);
    if (gpa) cells.push([t("detail_gpa"), gpa]);
    if (source) cells.push([t("detail_source"), source]);
  }
  return `<div class="wrap">
    <div class="crumb"><button data-action="go" data-route="explore">${esc(t("back_schools"))}</button></div>
    <div class="page-head" style="padding-top:6px">
      <h1>${esc(school.name)}</h1>
      <p>${esc(t("q3_sub", { school: school.name }))}</p>
    </div>
    ${cells.length ? `<div class="stat-grid">${cells.map(([l, v]) =>
      `<div class="stat-cell"><div class="st-label">${esc(l)}</div><div class="st-value">${esc(v)}</div></div>`).join("")}</div>
      <p class="sec-sub" style="margin-top:10px;font-size:13px;color:var(--sub)">${esc(t("stats_note"))}</p>` : ""}
    <div class="search-box">
      <label class="sr-only" for="majorSearch">${esc(t("major_search_ph"))}</label>
      <input id="majorSearch" type="search" placeholder="${esc(t("major_search_ph"))}" autocomplete="off">
    </div>
    <div class="major-list" id="majorList">
      ${sortedMajors(school).map((m) => {
        const verified = isVerifiedMajor(m.id);
        const sub = verified ? t("major_verified_on", { date: verifiedDateFor(m.id) || "" }) : t("major_needs");
        return `<button class="opt" data-action="explore-major" data-value="${esc(school.id)}|${esc(m.id)}" data-search="${esc(m.name.toLowerCase())}">
          <span>${esc(m.name)}<span class="opt-sub">${esc(sub)}</span></span>${badgeHtml(verified)}
        </button>`;
      }).join("")}
    </div>
    <div class="empty-state" id="majorEmpty" hidden>${esc(t("major_no_result"))}</div>
    <div class="detail-actions">
      <a class="btn-ghost" href="/schools/${esc(school.id)}">${esc(t("detail_official_page"))}</a>
    </div>
    <div class="page-foot"></div>
  </div>`;
}
function plainCourseList(raws, kind) {
  if (!raws.length) return "";
  const title = kind === "required" ? t("sec_required") : t("sec_recommended");
  const sub = kind === "required" ? t("sec_required_sub") : t("sec_recommended_sub");
  return `<div class="section">
    <h2>${esc(title)}</h2><p class="sec-sub">${esc(sub)}</p>
    <div class="course-list">${raws.map((raw) =>
      `<div class="course"><div class="course-top"><span class="c-name">${esc(raw)}</span>
       <span class="c-state ${kind === "required" ? "miss" : "rec"}">${esc(t(kind === "required" ? "chip_required" : "chip_recommended"))}</span></div></div>`).join("")}
    </div>
  </div>`;
}
function screenMajorDetail(schoolId, majorId) {
  const program = resolveProgram(schoolId, majorId);
  if (!program) return null;
  return `<div class="wrap">
    <div class="crumb"><button data-action="explore-school" data-value="${esc(schoolId)}">← ${esc(program.school.name)}</button></div>
    <div class="result-head" style="padding-top:6px">
      <div class="result-kicker">${esc(program.school.name)} ${badgeHtml(program.verified)}</div>
      <h1 class="result-big">${esc(program.major.name)}</h1>
    </div>
    ${verifyCardHtml(program)}
    ${program.hasData
      ? plainCourseList(program.requiredCourses, "required") +
        plainCourseList(program.recommendedCourses, "recommended") +
        conditionsHtml(program)
      : `<div class="empty-state">${esc(t("detail_no_req_data"))}</div>`}
    <div class="detail-actions">
      <button class="btn-primary" data-action="diagnose-preset" data-value="${esc(schoolId)}|${esc(majorId)}">${esc(t("detail_diagnose"))}</button>
      <a class="btn-ghost" href="/schools/${esc(schoolId)}">${esc(t("detail_official_page"))}</a>
    </div>
    <div class="page-foot"></div>
  </div>`;
}

/* ---------- roadmap ---------- */
function screenRoadmap() {
  const target = state.targets[state.currentTarget];
  const schoolId = target ? target.schoolId : null;
  const majorId = target ? target.majorId : null;
  if (!schoolId || !majorId) {
    return `<div class="wrap"><div class="page-head"><h1>${esc(t("roadmap_title"))}</h1>
      <p>${esc(t("roadmap_need_target"))}</p></div>
      <div class="result-actions"><button class="btn-primary" data-action="start-diagnosis">${esc(t("home_cta"))}</button></div>
      <div class="page-foot"></div></div>`;
  }
  const program = resolveProgram(schoolId, majorId);
  if (!program) return null;
  const terms = buildRoadmap(program, target ? target.planned : []);
  return `<div class="wrap">
    <div class="page-head">
      <h1>${esc(t("roadmap_title"))}</h1>
      <p>${esc(t("roadmap_sub", { school: program.school.name, major: program.major.name }))}</p>
    </div>
    ${terms.length ? terms.map((items, i) => `<div class="semester">
        <h3>${esc(t("semester_n", { n: i + 1 }))}</h3>
        <ul>${items.map((it) => `<li>${esc(it.raw)}
          <span class="badge ${it.kind === "required" ? "warn" : ""}" ${it.kind === "recommended" ? 'style="background:var(--soft);color:var(--sub)"' : ""}>${esc(t(it.kind === "required" ? "chip_required" : "chip_recommended"))}${it.planned ? " · " + esc(t("state_planned")) : ""}</span>
        </li>`).join("")}</ul>
      </div>`).join("")
      : `<div class="empty-state">${esc(t("roadmap_empty"))}</div>`}
    <div class="price-note">${esc(t("roadmap_note"))}</div>
    <div class="result-actions">
      <button class="btn-ghost" data-action="go" data-route="result">${esc(t("home_resume"))}</button>
    </div>
    <div class="page-foot"></div>
  </div>`;
}

/* ---------- pricing / essay ---------- */
function screenPricing() {
  const faqs = [1, 2, 3, 4].map((i) =>
    `<details><summary>${esc(t("faq" + i + "_q"))}</summary><p>${esc(t("faq" + i + "_a"))}</p></details>`).join("");
  return `<div class="wrap wide">
    <div class="page-head">
      <h1>${t("pricing_title")}</h1>
      <p>${esc(t("pricing_sub"))}</p>
    </div>
    <div class="plans">
      <div class="plan">
        <h3>${esc(t("plan_free"))}</h3>
        <div class="amount">${t("plan_free_amount")}</div>
        <ul><li>${esc(t("free_f1"))}</li><li>${esc(t("free_f2"))}</li><li>${esc(t("free_f3"))}</li><li>${esc(t("free_f4"))}</li></ul>
        <button class="btn-ghost" data-action="start-diagnosis">${esc(t("home_cta"))}</button>
      </div>
      <div class="plan featured">
        <span class="plan-badge">${esc(t("season_badge"))}</span>
        <h3>${esc(t("plan_season"))}</h3>
        <div class="amount">${t("season_amount")}</div>
        <ul><li>${esc(t("season_f1"))}</li><li>${esc(t("season_f2"))}</li><li>${esc(t("season_f3"))}</li><li>${esc(t("season_f4"))}</li><li>${esc(t("season_f5"))}</li></ul>
        <button class="btn-primary" data-action="go" data-route="pricing">${esc(t("waitlist_cta"))}</button>
      </div>
      <div class="plan">
        <h3>${esc(t("plan_monthly"))}</h3>
        <div class="amount">${t("monthly_amount")}</div>
        <ul><li>${esc(t("monthly_f1"))}</li><li>${esc(t("monthly_f2"))}</li></ul>
        <button class="btn-ghost" data-action="go" data-route="pricing">${esc(t("waitlist_cta"))}</button>
      </div>
    </div>
    <div class="price-note">${t("pricing_note")}</div>
    ${waitlistFormHtml("pricing")}
    <div class="faq"><h2>${esc(t("faq_title"))}</h2>${faqs}</div>
    <div class="page-foot">
      <button class="btn-primary" data-action="start-diagnosis">${esc(t("home_cta"))}</button>
    </div>
  </div>`;
}
function screenEssay() {
  return `<div class="wrap">
    <div class="page-head">
      <h1>${esc(t("essay_title"))}</h1>
      <p>${esc(t("essay_sub"))}</p>
    </div>
    <div class="verify-card warn">
      <div class="v-title">${esc(t("essay_status_title"))}</div>
      <p>${esc(t("essay_status_body"))}</p>
    </div>
    <div class="section">
      <h2>${esc(t("essay_included_title"))}</h2>
      <div class="checklist">
        <div class="check-item"><span class="box" aria-hidden="true"></span><div>${esc(t("essay_i1"))}</div></div>
        <div class="check-item"><span class="box" aria-hidden="true"></span><div>${esc(t("essay_i2"))}</div></div>
        <div class="check-item"><span class="box" aria-hidden="true"></span><div>${esc(t("essay_i3"))}</div></div>
      </div>
      <div class="source-box">${esc(t("essay_honest"))}</div>
    </div>
    <div class="result-actions">
      <button class="btn-primary" data-action="go" data-route="q1">${esc(t("essay_cta_diag"))}</button>
      <button class="btn-ghost" data-action="go" data-route="pricing">${esc(t("waitlist_cta"))}</button>
    </div>
    <div class="page-foot"></div>
  </div>`;
}


function screenMethod() {
  const sections = [1, 2, 3, 4, 5].map((i) =>
    `<div class="section"><h2>${esc(t("m" + i + "_t"))}</h2><p class="method-body">${esc(t("m" + i + "_b"))}</p></div>`).join("");
  return `<div class="wrap">
    <div class="page-head"><h1>${esc(t("method_title"))}</h1><p>${esc(t("method_sub"))}</p></div>
    ${sections}
    <div class="result-actions">
      <a class="btn-ghost" data-action="error-report" href="mailto:kimhamin060307@gmail.com?subject=${encodeURIComponent("[TransferCheck] Error report")}">${esc(t("error_report"))}</a>
      <button class="btn-primary" data-action="start-diagnosis">${esc(t("home_cta"))}</button>
    </div>
    <div class="page-foot"></div>
  </div>`;
}

/* ---------- router & actions ---------- */
const TITLES = {
  ko: "미국 대학 편입 선수과목 무료 진단 | TransferCheck",
  en: "Free U.S. College Transfer Prerequisite Check | TransferCheck",
  zh: "美国大学转学先修课免费诊断 | TransferCheck"
};
const DESCRIPTIONS = {
  ko: "목표 대학·전공에 필요한 선수과목 중 내가 빠뜨린 과목이 몇 개인지 무료로 확인하세요. 검증 완료로 표시한 요건은 공식 출처와 검증 날짜를 함께 보여주고, 미검증 전공은 공식 확인 필요로 표시합니다.",
  en: "Check which required transfer prerequisite courses you are still missing for your target university and major. Verified requirements show their official source and verification date.",
  zh: "免费确认目标大学·专业必修课中你还缺几门。标有“已核实”的要求附官方来源与核实日期，未核实专业标为“需官方确认”。"
};
function applyStaticI18n() {
  document.documentElement.lang = lang;
  document.title = TITLES[lang] || TITLES.en;
  const metaDesc = document.querySelector('meta[name="description"]');
  if (metaDesc) metaDesc.setAttribute("content", DESCRIPTIONS[lang] || DESCRIPTIONS.en);
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    el.textContent = t(el.getAttribute("data-i18n"));
  });
  const sel = document.getElementById("langSelect");
  if (sel) sel.value = lang;
}
function parseRoute() {
  const raw = (location.hash || "#home").slice(1);
  const parts = raw.split("/").map((p) => decodeURIComponent(p));
  return { name: parts[0] || "home", args: parts.slice(1) };
}
function go(route) {
  if (location.hash === "#" + route) render();
  else location.hash = route;
}
const DATA_ROUTES = new Set(["q2", "q3", "q5", "review", "result", "roadmap", "explore", "major"]);
function navKeyFor(routeName) {
  if (["q1", "q2", "q3", "q4", "q5", "review", "result", "roadmap", "freelimit"].includes(routeName)) return "diagnosis";
  if (["explore", "major"].includes(routeName)) return "explore";
  if (routeName === "method") return "method";
  return routeName;
}
function render(preserveScroll) {
  const { name, args } = parseRoute();
  const prevScrollY = preserveScroll ? window.scrollY : 0;
  const prevSearch = {};
  if (preserveScroll) {
    document.querySelectorAll('input[type="search"]').forEach((input) => {
      if (input.id && input.value) prevSearch[input.id] = input.value;
    });
  }
  document.querySelectorAll("[data-nav]").forEach((a) => {
    if (a.getAttribute("data-nav") === navKeyFor(name)) a.setAttribute("aria-current", "page");
    else a.removeAttribute("aria-current");
  });
  if (DATA_ROUTES.has(name) && !window.transferDatabase) {
    app().innerHTML = loadingHtml();
    ensureData()
      .then(() => { if (parseRoute().name === name) render(); })
      .catch(() => { app().innerHTML = dataErrorHtml(name); });
    return;
  }
  /* Flow guards: a fresh visit starts with no inputs, so deep links into
     later steps (or a result) route back to the first missing answer
     instead of showing pre-filled choices or a result. */
  if (name === "q2" && !state.from) { go("q1"); return; }
  if (name === "q3" && (!state.from || !state.schoolId)) { go(state.from ? "q2" : "q1"); return; }
  if (name === "q4" && !state.majorId) { go(state.schoolId ? "q3" : state.from ? "q2" : "q1"); return; }
  if ((name === "q5" || name === "review") && !state.gpa) {
    go(state.majorId ? "q4" : state.schoolId ? "q3" : state.from ? "q2" : "q1"); return;
  }
  let html = null;
  switch (name) {
    case "home": html = screenHome(); break;
    case "q1": html = screenQ1(); break;
    case "q2": html = screenQ2(); break;
    case "q3": html = screenQ3(); if (!html) { go("q2"); return; } break;
    case "q4": html = screenQ4(); break;
    case "q5": html = screenQ5(); if (!html) { go(state.schoolId ? "q3" : "q2"); return; } break;
    case "review": html = screenReview(); if (!html) { go("q2"); return; } break;
    case "result": {
      /* Result exists only after the review step creates a target
         (or an explicit resume). Direct hash access starts over. */
      if (state.currentTarget < 0 || !state.targets[state.currentTarget]) { go("q1"); return; }
      html = screenResult();
      if (!html) { go("q1"); return; }
      trackOnce("result_view_" + state.targets[state.currentTarget].majorId, "result_view", { school_id: state.targets[state.currentTarget].schoolId, major_id: state.targets[state.currentTarget].majorId });
      break;
    }
    case "roadmap": html = screenRoadmap(); if (!html) { go("q1"); return; } break;
    case "explore": html = args[0] ? screenExploreSchool(args[0]) : screenExplore(); if (!html) { go("explore"); return; } if (args[0]) track("explore_school_view", { school_id: args[0] }); break;
    case "major": html = screenMajorDetail(args[0], args[1]); if (!html) { go("explore"); return; } track("major_detail_view", { school_id: args[0], major_id: args[1], verified: String(isVerifiedMajor(args[1])) }); break;
    case "pricing": html = screenPricing(); trackOnce("pricing_view", "pricing_view", {}); trackOnce("waitlist_view_pricing", "waitlist_view", { context: "pricing" }); break;
    case "essay": html = screenEssay(); break;
    case "method": html = screenMethod(); trackOnce("method_view", "method_view", {}); break;
    case "freelimit": html = screenFreeLimit(); trackOnce("waitlist_view_freelimit", "waitlist_view", { context: "freelimit" }); break;
    default: html = screenHome();
  }
  app().innerHTML = html;
  bindSearchFilters();
  for (const id in prevSearch) {
    const input = document.getElementById(id);
    if (input) { input.value = prevSearch[id]; input.dispatchEvent(new Event("input")); }
  }
  window.scrollTo(0, prevScrollY);
}
function bindSearchFilters() {
  const pairs = [
    ["schoolSearch", "schoolList", "schoolEmpty"],
    ["majorSearch", "majorList", "majorEmpty"],
    ["exploreSearch", "exploreGrid", "exploreEmpty"]
  ];
  for (const [inputId, listId, emptyId] of pairs) {
    const input = document.getElementById(inputId);
    const list = document.getElementById(listId);
    if (!input || !list) continue;
    input.addEventListener("input", () => {
      const q = input.value.trim().toLowerCase();
      let visible = 0;
      list.querySelectorAll("[data-search]").forEach((el) => {
        const show = !q || el.getAttribute("data-search").includes(q);
        el.style.display = show ? "" : "none";
        if (show) visible++;
      });
      const empty = document.getElementById(emptyId);
      if (empty) empty.hidden = visible > 0;
    });
  }
}
function validateNext(route) {
  const { name } = parseRoute();
  if (name === "q1" && !state.from) { showFlowError(t("err_pick_one")); return false; }
  if (name === "q2" && !state.schoolId) { showFlowError(t("err_pick_school")); return false; }
  if (name === "q3" && !state.majorId) { showFlowError(t("err_pick_major")); return false; }
  if (name === "q4" && !state.gpa) { showFlowError(t("err_pick_one")); return false; }
  return true;
}
document.addEventListener("click", (event) => {
  const el = event.target.closest("[data-action]");
  if (!el) return;
  const action = el.getAttribute("data-action");
  const value = el.getAttribute("data-value");
  const route = el.getAttribute("data-route");
  switch (action) {
    case "go": go(route); break;
    case "start-diagnosis": {
      const preset = pendingTarget;
      resetDiagnosis();
      if (preset) {
        state.schoolId = preset.schoolId;
        state.majorId = preset.majorId;
        saveState();
      }
      track("diagnosis_start", {
        school_id: state.schoolId || "", major_id: state.majorId || "",
        verified: state.majorId ? String(isVerifiedMajor(state.majorId)) : "unknown",
        entry: preset ? "deeplink" : "direct"
      });
      if (parseRoute().name === "q1") render();
      else go("q1");
      break;
    }
    case "clear-deeplink":
      pendingTarget = null; render(true); break;
    case "error-report":
      track("error_report_click", {}); break;
    case "verify-alert": {
      const emailEl = document.getElementById("pfEmail");
      const errEl = document.getElementById("pfError");
      const doneEl = document.getElementById("pfDone");
      const email = emailEl ? emailEl.value.trim() : "";
      if (!validEmail(email)) {
        if (errEl) { errEl.textContent = t("pf_email_err"); errEl.classList.add("show"); }
        break;
      }
      const school = schoolById(state.schoolId);
      const major = school ? visibleMajors(school).find((m) => m.id === state.majorId) : null;
      track("verification_alert_submit", { school_id: state.schoolId || "", major_id: state.majorId || "" });
      demandLog({ type: "verification_alert", school_id: state.schoolId, major_id: state.majorId });
      const subject = encodeURIComponent("[TransferCheck] Verification alert: " + (school ? school.name : "") + " / " + (major ? major.name : ""));
      const body = encodeURIComponent("Email: " + email + "\nSchool: " + (school ? school.name : "") + "\nMajor: " + (major ? major.name : ""));
      if (doneEl) doneEl.textContent = t("pf_alert_done");
      location.href = "mailto:kimhamin060307@gmail.com?subject=" + subject + "&body=" + body;
      break;
    }
    case "waitlist-submit": {
      const context = value || "pricing";
      const emailEl = document.getElementById("wlEmail-" + context);
      const errEl = document.getElementById("wlError-" + context);
      const doneEl = document.getElementById("wlDone-" + context);
      const email = emailEl ? emailEl.value.trim() : "";
      if (!validEmail(email)) {
        if (errEl) { errEl.textContent = t("wl_email_err"); errEl.classList.add("show"); }
        break;
      }
      const payerEl = document.querySelector('input[name="wlPayer-' + context + '"]:checked');
      const priceEl = document.querySelector('input[name="wlPrice-' + context + '"]:checked');
      const targetEl = document.getElementById("wlTarget-" + context);
      const payer = payerEl ? payerEl.value : "";
      const price = priceEl ? priceEl.value : "";
      track("waitlist_submit", { context, payer, price_hypothesis: price });
      demandLog({ type: "waitlist", context, payer, price_hypothesis: price });
      const subject = encodeURIComponent(t("waitlist_subject"));
      const body = encodeURIComponent(
        t("waitlist_body") + "\nEmail: " + email +
        "\nPayer: " + (payer || "-") +
        "\nPrice hypothesis: " + (price || "-") +
        "\nTarget: " + (targetEl ? targetEl.value : "-"));
      if (doneEl) doneEl.textContent = t("wl_done");
      location.href = "mailto:kimhamin060307@gmail.com?subject=" + subject + "&body=" + body;
      break;
    }
    case "resume-diagnosis": go(resumeDiagnosis()); break;
    case "next":
      if (validateNext(route)) {
        track("diagnosis_step_complete", { step: parseRoute().name, next_step: route,
          school_id: state.schoolId || "", major_id: state.majorId || "",
          verified: state.majorId ? String(isVerifiedMajor(state.majorId)) : "unknown" });
        go(route);
      }
      break;
    case "retry-data": ensureData().then(render).catch(() => { app().innerHTML = dataErrorHtml(route); }); break;
    case "select-from":
      state.from = value; saveState(); render(true); break;
    case "select-gpa":
      state.gpa = value; saveState(); render(true); break;
    case "select-school":
      if (state.schoolId !== value) { state.schoolId = value; state.majorId = null; }
      saveState(); render(true); break;
    case "select-major":
      state.majorId = value; saveState();
      track("preflight_view", { school_id: state.schoolId || "", major_id: value, verified: String(isVerifiedMajor(value)) });
      render(true); break;
    case "chip": {
      const raw = decodeURIComponent(value);
      if (state.takenRaw.has(raw)) {
        state.takenRaw.delete(raw);
      } else if (requirementMet(raw, takenCatalogIds())) {
        /* Pre-checked via a matching course from another major: uncheck by
           removing the taken entries that satisfy this requirement. */
        const ids = new Set(canonicalIds(raw));
        for (const taken of [...state.takenRaw]) {
          if (canonicalIds(taken).some((id) => ids.has(id))) state.takenRaw.delete(taken);
        }
      } else {
        state.takenRaw.add(raw);
      }
      saveState();
      const program = currentProgram();
      const on = program ? requirementMet(raw, takenCatalogIds()) : state.takenRaw.has(raw);
      el.classList.toggle("selected", on);
      el.setAttribute("aria-pressed", String(on));
      const live = document.getElementById("liveCount");
      if (live && program) live.innerHTML = liveCountHtml(program);
      break;
    }
    case "finish-review": {
      const idx = upsertTarget(state.schoolId, state.majorId);
      const program = currentProgram();
      const d = program ? diagnose(program, []) : null;
      track("diagnosis_complete", {
        school_id: state.schoolId || "", major_id: state.majorId || "",
        verified: state.majorId ? String(isVerifiedMajor(state.majorId)) : "unknown",
        gpa_range: state.gpa || "",
        missing_bucket: d ? (d.missing.length === 0 ? "0" : d.missing.length <= 2 ? "1-2" : d.missing.length <= 5 ? "3-5" : "6+") : "unknown"
      });
      if (idx === -1) go("freelimit");
      else go("result");
      break;
    }
    case "plan": {
      const raw = decodeURIComponent(value);
      const target = state.targets[state.currentTarget];
      if (!target) break;
      const i = target.planned.indexOf(raw);
      if (i === -1) target.planned.push(raw); else target.planned.splice(i, 1);
      saveState();
      const y = window.scrollY;
      render();
      window.scrollTo(0, y);
      break;
    }
    case "target-tab": {
      state.currentTarget = Number(value);
      const target = state.targets[state.currentTarget];
      if (target) { state.schoolId = target.schoolId; state.majorId = target.majorId; }
      saveState(); render();
      break;
    }
    case "other-school":
      if (state.targets.length >= FREE_TARGET_LIMIT) { go("freelimit"); break; }
      state.schoolId = null; state.majorId = null; saveState();
      go("q2");
      break;
    case "explore-school": go("explore/" + encodeURIComponent(value)); break;
    case "explore-major": {
      const [sid, mid] = value.split("|");
      go("major/" + encodeURIComponent(sid) + "/" + encodeURIComponent(mid));
      break;
    }
    case "diagnose-preset": {
      const [sid, mid] = value.split("|");
      state.schoolId = sid; state.majorId = mid; saveState();
      if (!state.from) go("q1");
      else if (!state.gpa) go("q4");
      else go("q5");
      break;
    }
  }
});
document.getElementById("langSelect").addEventListener("change", (event) => {
  lang = event.target.value;
  try { localStorage.setItem("tc_lang", lang); } catch (e) { /* storage unavailable */ }
  try {
    const url = new URL(location.href);
    url.searchParams.set("lang", lang);
    history.replaceState(null, "", url);
  } catch (e) { /* URL update is best-effort */ }
  applyStaticI18n();
  render(true);
});
window.addEventListener("hashchange", render);

/* ---------- init ---------- */
try { localStorage.setItem("tc_lang", lang); } catch (e) { /* storage unavailable */ }
loadState();
applyStaticI18n();
render();
preloadDataIdle();
if (DEEP_LINK_PARAMS.school) ensureData().then(resolveDeepLink).catch(() => { /* invalid/unavailable: home stays clean */ });
let abandonSent = false;
function maybeTrackAbandon() {
  if (abandonSent) return;
  const name = parseRoute().name;
  if (["q1", "q2", "q3", "q4", "q5", "review"].includes(name) && (state.from || state.schoolId)) {
    abandonSent = true;
    track("diagnosis_abandon", { step: name, school_id: state.schoolId || "", major_id: state.majorId || "" });
  }
}
document.addEventListener("visibilitychange", () => { if (document.visibilityState === "hidden") maybeTrackAbandon(); });
window.addEventListener("pagehide", maybeTrackAbandon);
