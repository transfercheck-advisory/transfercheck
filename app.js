/* TransferCheck app — 2026-12-25 diagnosis-first redesign.
   Data files (transfer-data.js / course-catalog.js / transfer-stats.js) are
   lazy-loaded on demand; the first screen renders without them.
   Verified badges come only from VERIFIED_REQUIREMENT_OVERRIDES entries that
   were checked against official sources (verified !== false). Everything
   else is shown as "official check needed" — never filled with templates. */
"use strict";

const I18N = {
ko: {

  p1_term_q: "편입 희망 학기", term_2027_fall: "2027 가을", term_2028_spring: "2028 봄", term_2028_fall: "2028 가을", term_later: "그 이후 / 미정",
  p1_origin_title: "지금 다니는 학교를 알려주세요", p1_origin_sub: "지금 다니는 학교와 거주 여부에 따라 기준이 달라져요. 모르면 모르겠음을 골라도 됩니다.",
  p1_origin_school: "지금 다니는 학교 이름 (선택)", p1_origin_school_ph: "예: Santa Monica College",
  p1_origin_state: "지금 학교가 있는 주", state_ca: "캘리포니아", state_tx: "텍사스", state_other_us: "미국 다른 주", state_outside: "미국 밖",
  p1_residency_q: "목표 학교가 있는 주의 거주자인가요?", res_in: "그 주 거주자", res_out: "타주 거주자", res_intl: "국제학생 (F-1 등)", res_unknown: "모르겠음",
  p1_credits_q: "이수 학점 (semester 기준, 예정 포함, 선택)", p1_credits_ph: "예: 60",
  p1_gpa_exact_q: "GPA 정확한 숫자 (선택, 모르면 구간 선택)", p1_gpa_exact_ph: "예: 3.72",
  p1_gpa_or_range: "정확한 숫자를 모르면 구간을 고르세요",
  p1_seg_direct: "직접 체크", p1_seg_transcript: "성적표 업로드 (비공식)",
  p1_transcript_soon: "성적표 첨부는 준비 중입니다. 지금은 직접 체크로 진행해 주세요. 첨부가 열리면 확인 표에서 본인이 확인한 과목만 반영됩니다.",
  st_done: "완료", st_planned: "예정", st_missing: "미이수", st_unknown: "모르겠음",
  p1_course_sub: "과목마다 완료·예정·미이수·모르겠음 중 하나를 고르세요. 안 고른 과목은 미확인으로 남습니다.",
  p1_ladder_q: "어디까지 들었나요?", p1_ladder_none: "아직 안 들음",
  p1_search_add_q: "목록에 없는 과목 추가", p1_search_add_ph: "과목 이름 입력", p1_search_add_btn: "완료 과목으로 추가",
  state_select_ph: "주 선택", p1_ladder_each: "어디까지 들었나요? 과목마다 따로 골라주세요.",
  lab_q: "실험(lab)도 들었나요?", lab_yes: "lab 완료", lab_no: "lab 미이수", lab_unknown: "모르겠음",
  add_match_title: "입력한 과목과 비슷한 목표 학교 과목이에요. 맞는 걸 골라주세요.",
  add_match_keep: "해당 없음, 입력한 이름 그대로 추가", add_match_cancel: "취소",
  add_added_as: "{input} → {matched} 완료로 반영했어요.", add_lab_only: "{matched} lab 완료로 반영했어요. 강의 이수 여부는 위에서 따로 골라주세요.",
  add_unmatched: "\"{input}\" 그대로 추가했어요. 목표 학교 과목과 같은지는 확인이 필요해요.",
  custom_added_title: "직접 추가한 과목", custom_unmatched_tag: "확인 필요",
  reason_lab_missing: "실험(lab)이 필요한 과목인데 lab 이수가 확인되지 않았어요.",
  reason_same_state: "지금 학교와 목표 학교가 같은 주에 있어요. 거주자 판정은 거주 여부 답변을 따릅니다.",
  err_credits: "이수 학점은 0에서 200 사이 숫자로 입력해 주세요.",
  comp_title: "경쟁력 점검", comp_sub: "필수 요건을 넘어 학점·상위 과목·활동·에세이 준비 상태를 봅니다. 공식 합격자 범위가 있는 항목만 그 범위와 비교해요.",
  comp_gpa: "평점 (GPA)", comp_upper: "상위·권장 과목", comp_ec: "활동 (EC)", comp_essay: "에세이 준비",
  comp_strong: "강함", comp_ok: "무난", comp_weak: "보완 필요", comp_unknown: "미확인", comp_na: "해당 없음",
  comp_gpa_range: "내 GPA {mine} · 합격자 중간 50% {range}", comp_gpa_no_range: "이 학교는 합격자 GPA 범위를 공식 공개하지 않아 위치를 표시하지 않아요. 최소 기준 {min}과만 비교합니다.",
  comp_gpa_no_range_nomin: "이 학교는 합격자 GPA 범위를 공식 공개하지 않아 위치를 표시하지 않아요.",
  comp_gpa_next: "남은 학기 성적을 올리는 게 가장 직접적인 보완이에요.",
  comp_upper_count: "{done}/{total}개 이수·예정", comp_upper_missing: "아직 안 들은 상위 과목: {list}",
  comp_upper_none: "이 전공은 공식 권장·상위 과목 목록이 없어요.", comp_upper_next: "상위 과목을 채우면 필수 요건 충족을 넘어 경쟁력이 올라가요.",
  comp_ec_notyet: "활동 깊이를 아직 입력하지 않았어요. 기간·역할·전공 관련성을 확인하면 판정에 반영돼요.",
  comp_ec_weak_next: "한 활동을 오래 이어가고, 역할이나 전공 관련성을 키우는 게 보완 방향이에요.",
  comp_ec_ok_next: "활동 깊이가 확인됐어요. 에세이 소재로 쓸 구체적인 장면을 정리해 두세요.",
  comp_essay_notyet: "에세이 준비 상태를 아직 입력하지 않았어요. 주제·초안 여부를 확인하면 판정에 반영돼요.",
  comp_essay_weak_next: "주제를 정하고 초안을 쓰는 단계까지 가는 게 보완 방향이에요.",
  comp_essay_ok_next: "준비 상태가 확인됐어요. 남은 건 다듬기예요.",
  comp_check_btn: "확인하기",
  add_match_none: "비슷한 목표 학교 과목을 찾지 못했어요. 그대로 추가하면 확인 필요로 표시돼요.",
  aha_unknown_only: "미확인 과목 {n}개를 확인하면 판정이 더 정확해져요.",
  reason_credits_below: "이수 학점(예정 포함) {credits}학점이 최소 {min}학점에 못 미쳐요.",
  comp_upper_unknown: "미확인 상위 과목 {n}개는 아직 안 들은 것으로 세지 않았어요.",
  p1_trap_title: "과목 종류를 한 번만 확인할게요", trap_physics: "물리 과목이 미적분 기반(calculus-based)이었나요?", trap_chem: "화학 과목에 실험(lab)이 포함됐나요?", trap_cs: "프로그래밍 과목 언어가 C++ 또는 Java였나요?", trap_stats: "통계 과목이 미적분 기반이었나요?",
  ans_yes: "예", ans_no: "아니요", ans_unknown: "모르겠음",
  p1_cbelow_q: "필수 과목 중 C 이하 성적이 있나요?",
  p1_english_title: "영어·시험 조건을 확인할게요", p1_english_sub: "학교마다 영어 조건이 달라요. 점수가 필요 없는 학교도 있고, 최소 점수가 있거나 작문 이수로 대체되는 학교도 있어요.",
  p1_comp_q: "영어 작문 과목(English Composition)을 기준 성적 이상으로 이수했나요?", comp_two: "2과목 이수", comp_one: "1과목 이수", comp_none: "이수 안 함",
  p1_test_q: "영어 시험 점수 (있으면)", test_none: "없음 / 아직 안 봄",
  p1_sat_q: "SAT 점수 (이 학교는 편입에도 요구할 수 있어요)", sat_none: "없음",
  grade_A: "합격자 스펙에 부합해요", grade_B: "충분히 지원해볼 만해요", grade_C: "쉽진 않지만 도전해볼 가치가 있어요", grade_D: "현실적으로는 희박해요", grade_E: "지금 상태로는 자격 요건부터 채워야 해요",
  grade_range: "{a}~{b} 사이로 보여요", grade_none_title: "아직 등급을 내리지 않아요",
  grade_none_body: "이 전공은 아직 공식 출처 대조가 끝나지 않아 등급을 내지 않아요. 아래 항목만 참고해 주세요.", grade_hold_title: "미확인 항목이 많아 등급을 보류해요", grade_hold_body: "검증이 끝난 전공이에요. 미확인 항목을 확인하면 등급 범위가 좁혀져요.", p2_grade_hold: "미확인 많아 보류",
  grade_not_prob: "이 등급은 합격 확률이 아니라, 공식 요건과 공개된 합격 수준에 비춘 준비 상태입니다.",
  sched_possible: "일정: 가능", sched_tight: "일정: 빡빡함", sched_impossible: "일정: 이번 사이클 불가", sched_unknown: "일정: 학기 미정이라 판단 보류",
  aha_deadline: "마감까지 남은 학기가 약 {terms}개예요. 빠진 필수 {n}개 중 {course}부터 시작해야 순서가 맞아요.",
  aha_all_met: "필수 과목은 채워졌어요. 이제 GPA 위치와 권장 과목이 경쟁력을 가릅니다.",
  aha_gate: "지원 자격 조건부터 확인하세요: {reason}",
  gate_title: "지원 자격 조건", gate_gpa: "최소 GPA", gate_required: "필수 과목", gate_english: "영어 조건", gate_credits: "이수 학점",
  gate_ok: "충족", gate_planned: "예정 충족", gate_fail: "미충족", gate_unknown: "미확인",
  reason_gpa_below_range: "GPA가 공개된 합격 중간 범위({range}) 아래예요.", reason_gpa_range_straddle: "입력한 GPA 구간이 합격 중간 범위({range}) 하한에 걸쳐 있어요. 정확한 GPA를 넣으면 위치가 확정돼요.",
  reason_gpa_in_range: "GPA가 공개된 합격 중간 범위({range}) 안에 있어요.",
  reason_gpa_above_range: "GPA가 공개된 합격 중간 범위({range}) 위예요.",
  reason_gpa_gate_fail: "GPA가 이 학교 최소 기준 {min} 아래예요.",
  reason_required_missing: "필수 과목 {n}개가 아직 미이수예요.",
  reason_major_closed: "이 전공은 현재 외부 편입생을 받지 않아요. 지원 전 공식 페이지에서 재개 여부를 확인하세요.",
  reason_required_planned: "필수 과목은 예정까지 포함하면 채워져요.",
  reason_required_done: "필수 과목을 모두 이수했어요.",
  reason_rec_gap: "권장·심화 과목 {done}/{total}개만 채워졌어요.",
  reason_rec_done: "권장·심화 과목까지 잘 채워졌어요.",
  reason_ccc: "캘리포니아 CC 출신은 UC 편입에서 우선 심사 대상이에요.",
  reason_unknown: "미확인 항목 {n}개가 등급을 바꿀 수 있어요.",
  reason_cbelow: "필수 과목 중 C 이하 성적이 있어 재수강 검토가 필요해요.",
  reason_trap: "과목 종류 확인이 안 된 항목이 있어 인정 여부가 갈릴 수 있어요.",
  up_gpa: "GPA를 합격 중간 범위까지 올리면 한 단계 오를 수 있어요.",
  up_required: "빠진 필수 과목을 예정으로 확정하면 한 단계 오를 수 있어요.", up_lab: "실험(lab) 이수 여부를 확인하면 판정이 더 정확해져요.",
  up_rec: "권장·심화 과목을 채우면 한 단계 오를 수 있어요.",
  up_unknown: "미확인 항목을 확인하면 등급 범위가 좁혀져요.",
  up_none: "지금은 예정 과목을 실제로 이수하는 것이 가장 중요해요.",
  unknown_n: "미확인 {n}개", m1_title: "권장·심화 과목까지 확인하기", m1_desc: "권장 과목 이수 상태를 채우면 경쟁력을 더 정확히 볼 수 있어요.", m1_cta: "이어서 확인하기", m1_back: "결과로 돌아가기",
  module_soon: "다음 단계 안내", module_soon_desc: "성적·활동·에세이 확인은 다음 단계에서 열립니다.",
  p2_modules_title: "이어서 확인하면 근거가 더 또렷해져요", p2_modules_sub: "채울 때마다 등급과 근거가 어떻게 바뀌는지 알려드려요.",
  p2_m2_title: "과목 성적 확인하기", p2_m2_desc: "B보다 낮은 과목만 골라주세요. 나머지는 B 이상으로 보고 선수과목 GPA를 어림해요.",
  p2_m2_none: "B보다 낮은 과목 없어요", p2_m2_done: "성적 확인 완료", p2_prereq_gpa: "선수과목 GPA 어림값 {gpa} (고른 과목은 C, 나머지는 B로 계산한 어림이에요)",
  p2_m3_title: "활동 확인하기", p2_m3_desc: "해온 활동의 종류와 기간, 맡은 역할만 알려주세요. 잘하고 못하고를 판단하지 않아요.",
  p2_m3_not_needed: "이 학교는 활동 목록을 심사 요소로 쓰지 않아요. 확인하지 않아도 등급에 영향이 없어요.",
  p2_ec_q: "어떤 활동을 해왔나요? (여러 개 선택 가능)", ec_research: "연구·실험", ec_tutor: "튜터링·교육", ec_club: "동아리·학생회", ec_work: "일·인턴", ec_volunteer: "봉사", ec_competition: "대회·프로젝트", ec_none: "특별한 활동 없음",
  p2_ec_duration_q: "가장 오래 한 활동 기간", ec_dur_short: "한 학기 미만", ec_dur_term: "한 학기~1년", ec_dur_long: "1년 이상",
  p2_ec_role_q: "맡은 역할", ec_role_member: "참여자", ec_role_leader: "리더·운영", ec_role_founder: "창립·주도",
  p2_ec_related_q: "목표 전공과 관련 있는 활동이 있나요?",
  p2_m4_title: "에세이·추천서 준비 확인하기", p2_m4_title_essay: "에세이 준비 확인하기", p2_m4_desc: "글의 좋고 나쁨은 판단하지 않아요. 소재와 준비 상태만 확인해요.",
  p2_essay_topic_q: "에세이 소재를 정했나요?", essay_topic_yes: "소재 정함", essay_topic_no: "아직 못 정함",
  p2_essay_why_q: "이 학교를 고른 이유를 구체적으로 쓸 수 있나요?",
  p2_essay_status_q: "작성 상태", essay_st_none: "아직 시작 안 함", essay_st_draft: "초안 있음", essay_st_revised: "다듬는 중·완성",
  p2_essay_feedback_q: "다른 사람에게 읽어봐 달라고 했나요?",
  p2_rec_q: "추천서를 써줄 분이 정해졌나요?", rec_yes: "정해졌어요", rec_asking: "부탁하는 중", rec_no: "아직 없어요",
  p2_module_save: "저장하고 결과 보기", p2_feedback_changed: "반영했어요. 등급이 {before}에서 {after}로 바뀌었어요.", p2_feedback_same: "반영했어요. 등급은 그대로지만 근거가 더 또렷해졌어요.", p2_feedback_firm: "반영했어요. 범위로 보이던 등급이 {after} 하나로 좁혀졌어요.",
  p2_compare_title: "검증 완료 학교끼리 비교하기", p2_compare_desc: "같은 전공이 검증 완료된 학교만 나란히 비교해요. 검증 상태가 다른 학교는 과목 비교에서 빼요.",
  p2_compare_cta: "비교표 보기", p2_compare_missing: "빠진 필수", p2_compare_grade: "준비 상태", p2_compare_blocked: "검증 완료 전공이 없어 비교할 수 없어요. 검증이 끝나면 알려드릴게요.",
  p2_unlocks_title: "여러 학교에서 함께 필요한 과목", p2_unlocks_body: "{course} 과목은 {n}개 학교에서 아직 빠진 필수 과목이에요.",
  p2_whatif_title: "이 과목을 들으면 어떻게 될까요?", p2_whatif_desc: "빠진 필수 과목을 눌러 예정으로 바꿔보세요. 등급 변화 미리보기예요. 실제 입력은 바뀌지 않아요.",
  p2_whatif_result: "{course} 예정으로 바꾸면 등급이 {before}에서 {after}로 보여요.",
  p2_transcript_title: "성적표 업로드 (비공식)", p2_transcript_desc: "학생 포털 성적표에서 과목 줄을 복사해 붙여넣으세요. 학번·생년월일처럼 보이는 숫자는 이 기기에서 가린 뒤 읽고, 원본은 저장하지 않아요.",
  p2_transcript_ph: "예: MATH 151 Calculus I 4.0 A", p2_transcript_parse: "과목 읽기", p2_transcript_confirm_title: "읽은 과목을 확인해 주세요",
  p2_transcript_confirm_desc: "맞는 줄만 골라 반영하세요. 자동으로 적용하지 않아요.", p2_transcript_apply: "고른 과목 반영하기",
  p2_transcript_none: "과목 줄을 찾지 못했어요. 과목 코드와 성적이 있는 줄을 붙여넣어 보세요.",
  p2_transcript_file_note: "파일로 올리는 방식은 준비 중이에요. 지금은 성적표 내용을 복사해 붙여넣어 올려주세요.",
  p2_transcript_applied: "{n}개 과목을 완료로 반영했어요. 과목 종류 확인은 직접 체크 화면에서 마저 해주세요.",
  p2_micro_title: "빠르게 먼저 볼까요?", p2_micro_sub: "세 가지만 고르면 대략적인 위치를 먼저 알려드려요. 정확한 등급은 전체 진단에서 나와요.",
  p2_micro_gpa_q: "현재 GPA 구간", p2_micro_req_q: "목표 전공 필수 과목은 얼마나 들었나요?", micro_req_all: "거의 다 들음", micro_req_half: "절반쯤 들음", micro_req_few: "아직 많이 남음", micro_req_unknown: "잘 모르겠음",
  p2_micro_term_q: "편입 희망 학기", p2_micro_cta: "대략적인 위치 보기", p2_micro_result_title: "대략적인 위치예요",
  p2_micro_strong: "GPA와 과목 준비가 목표 학교 수준에 가까워 보여요. 빠진 과목이 있는지 전체 진단으로 확인해 보세요.",
  p2_micro_mid: "지원을 노려볼 만한 구간으로 보여요. 빠진 필수 과목이 몇 개인지가 관건이에요.",
  p2_micro_weak: "지금 구간에서는 준비를 더 채우는 게 먼저예요. 무엇부터 채울지 전체 진단이 알려줘요.",
  p2_micro_unknown: "정보가 부족해 대략적인 위치도 말하기 어려워요. 전체 진단에서 하나씩 확인해 보세요.",
  p2_micro_full: "전체 진단으로 자세히 확인하기", p2_micro_note: "이건 세 문항만으로 본 어림이에요. 등급이 아니에요.",
  p2_share_title: "준비 상태 카드 공유하기", p2_share_desc: "목표 학교와 필수 과목 진행 상황만 담아요. GPA·등급·빠진 과목 이름은 넣지 않아요.",
  p2_share_optin: "공유 카드 만들기에 동의해요", p2_share_make: "카드 만들기", p2_share_copy: "문구 복사하기", p2_share_copied: "복사했어요.",
  p2_share_text: "{school} {major} 편입 준비 중 · 필수 과목 {done}/{total}개 완료 · TransferCheck에서 확인했어요",
  p2_ics_title: "마감 캘린더에 넣기", p2_ics_desc: "목표 학기 시작 전 점검 일정을 캘린더 파일로 내려받아요. 학교 공식 마감일이 아니니 공식 페이지에서 꼭 확인하세요.",
  p2_ics_btn: "캘린더 파일 받기", p2_alert_title: "출시 알림 신청하기", p2_alert_desc: "유료 기능이 열리면 알려드릴게요. 요건 변경 감시는 아직 제공하지 않아요.",
  reason_ec_weak: "활동 준비가 아직 얇아요. 기간이나 역할이 쌓이면 근거가 강해져요.", reason_ec_ok: "활동 기간과 역할이 확인돼요.",
  reason_essay_weak: "에세이 소재와 초안 준비가 아직이에요.", reason_essay_ok: "에세이 준비 상태가 확인돼요.", reason_gpa_competitive: "공학 계열 경쟁 지원자 GPA 기준({min})보다 낮아요.",
  reason_rec_weak: "추천서 준비가 아직이에요.", reason_grades_below: "B보다 낮은 필수 과목이 {n}개 있어요.",

  diff_only_note: "이전 진단에서 완료로 확인된 과목은 접어뒀어요. 다른 과목만 확인하면 됩니다.",
  done_folded: "이미 완료 확인된 과목 {n}개",
  r_term: "희망 학기", r_origin: "현재 학교", r_residency: "거주 여부", r_credits: "이수 학점",
  err_gpa_exact: "GPA는 0~4.0 사이 숫자로 입력해 주세요.",
  skip: "본문으로 건너뛰기",
  nav_diagnosis: "무료 진단", nav_explore: "학교·전공 탐색", nav_pricing: "가격", nav_essay: "에세이 안내",
  lang_label: "언어 선택",
  footer_schools: "학교별 편입 요건", footer_terms: "이용약관", footer_privacy: "개인정보처리방침",
  footer_refund: "환불 및 해지 정책", footer_contact: "문의: kimhamin060307@gmail.com",
  footer_note: "TransferCheck은 참고용 도구이며 합격을 보장하지 않습니다. 검증 완료로 표시한 요건은 공식 출처와 대조한 날짜를 함께 보여드리며, 그 외 항목은 공식 확인 필요로 표시합니다. 지원 전에는 반드시 목표 대학 공식 페이지에서 최종 요건을 확인하세요. 모든 대학 이름은 해당 소유자의 상표이며, TransferCheck은 이들 대학과 공식 제휴 관계가 없습니다.",
  home_eyebrow: "미국 대학 편입 학교 추천·필수 과목 진단",
  home_h1: "빠진 필수 과목 때문에<br><em>지원 자격</em>을 놓치지 않게.",
  home_lead: "목표 대학·전공에 필요한 과목 중 내가 아직 안 들은 게 몇 개인지.",
  home_cta: "무료 진단 시작하기",
  home_trust: "가입 없이 바로 확인 · 지금은 진단과 학교 추천을 무료로 볼 수 있어요<br><b>검증 완료</b> 표시는 공식 출처와 대조한 전공에만 붙습니다",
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
  how_title: "이렇게 확인해요",
  how1_t: "목표 대학·전공 선택", how1_d: "학교를 고르면 그 학교 전공만 나와요. 검증 상태도 함께 표시돼요.",
  how2_t: "들은 과목 체크", how2_d: "목표 전공 요건과 관련된 과목만 추려서 보여드리니, 들은 것만 고르면 됩니다.",
  how3_t: "빠진 과목과 다음 행동 확인", how3_d: "필수·권장·충족을 나눠 보여주고, 공식 출처 링크와 검증 날짜를 함께 제공합니다.",
  verify_explain: "<b>검증 완료</b> 배지는 공식 대학 페이지와 직접 대조한 전공 요건에만 붙고, 출처 링크와 검증 날짜를 함께 보여드려요. 아직 대조하지 않은 전공은 <b>공식 확인 필요</b>로 표시하며, 확인한 것만 보여드려요.",
  badge_verified: "검증 완료", badge_needs: "공식 확인 필요",
  verified_majors_exist: "검증 완료 전공 있음",
  back: "뒤로", next: "다음",
  chapter_situation: "내 상황", chapter_target: "목표", chapter_courses: "들은 과목", chapter_review: "입력 확인",
  q1_title: "지금 어디서 공부하고 있나요?", q1_sub: "유형만 먼저 고르면 됩니다. 학교 이름은 다음 단계에서 선택 입력이에요.",
  from_cc: "미국 커뮤니티칼리지", from_4yr: "미국 4년제 대학", from_kr: "한국 대학", from_other: "그 외",
  q2_title: "어느 대학으로 편입하고 싶나요?",
  q2_sub: "검증 상태는 전공마다 다릅니다. 학교를 고른 뒤 전공 화면에서 확인하세요.",
  school_search_ph: "학교 이름 검색 (예: UCLA, Michigan)",
  school_no_result: "검색 결과가 없습니다. 다른 이름으로 검색해 보세요.",
  loading_data: "학교·전공 데이터를 불러오는 중입니다…",
  data_error: "데이터를 불러오지 못했습니다. 연결을 확인하고 다시 시도해 주세요.",
  retry: "다시 시도",
  q3_title: "목표 전공은 무엇인가요?",
  q3_sub: "{school} 전공만 보여드려요. 검증 상태를 함께 확인하세요.",
  major_search_ph: "전공 이름 검색 (예: Computer Science)",
  major_no_result: "이 학교에서 검색 결과가 없습니다. 다른 이름으로 검색해 보세요.",
  major_verified_on: "공식 출처 대조 완료 · {date}",
  major_needs: "아직 공식 출처와 대조 전입니다",
  q4_title: "현재 GPA는 어느 구간인가요?",
  gpa_why_q: "왜 묻나요?",
  gpa_why: "빠진 과목 개수와는 별개로, 결과 화면에서 목표 학교 합격자 GPA 구간(공개된 경우)과 비교해 지금 위치를 보여드리기 위해서예요. 정확한 숫자를 넣으면 위치가 더 또렷해져요.",
  gpa_none: "아직 없음",
  q5_title: "이미 들은 과목을 골라주세요",
  q5_sub: "{school} {major} 요건과 관련된 과목만 추렸어요. 수강 중인 과목도 포함하세요.",
  chip_required: "필수", chip_recommended: "권장",
  live_none: "아직 고른 과목이 없어요. 없으면 그대로 다음으로 가도 돼요.",
  live_met: "지금까지 <b>필수 요건 {total}개 중 {met}개</b>를 충족했어요. 결과 화면에서 빠진 과목을 확인할 수 있습니다.",
  q5_no_data_title: "이 전공은 아직 요건 데이터가 없습니다",
  q5_no_data_body: "공식 출처와 대조한 과목 목록이 아직 없어서, 결과 화면에서 확인 방법을 안내해요.",
  to_review: "입력 확인하기",
  err_pick_one: "하나를 선택해 주세요.", err_pick_school: "목표 대학을 선택해 주세요.", err_pick_major: "목표 전공을 선택해 주세요.",
  review_title: "이대로 진단할까요?", review_sub: "틀린 항목이 있으면 수정해서 다시 계산할 수 있어요.",
  r_from: "현재 학교", r_school: "목표 대학", r_major: "목표 전공", r_gpa: "GPA", r_taken: "들은 과목",
  r_none: "없음", edit: "수정", review_cta: "진단 결과 보기",
  review_trust: "결과는 가입·결제 없이 바로 보여드려요",
  result_kicker: "{school} · {major} 진단 결과",
  result_missing: "빠진 필수 과목 <span class=\"num\">{n}개</span>",
  result_all_met: "필수 과목은 <span class=\"num zero\">모두 충족</span>했어요",
  result_no_data_big: "아직 요건 데이터가 없는 전공입니다",
  status_need: "지원 전 보완 필요", status_done: "핵심 필수 과목 충족", status_nodata: "공식 확인 필요",
  result_limit: "공식 요건과 대조한 결과예요. 합격 여부는 심사 전체로 결정됩니다.",
  result_limit_nodata: "이 전공은 공식 출처와 대조한 요건 목록이 아직 없습니다. 아래 공식 링크에서 직접 확인해 주세요. 합격을 보장하지 않습니다.",
  verify_ok_title: "검증 완료 · {school} {major} 필수 과목",
  verify_ok_body: "공식 출처와 대조했습니다. 검증일 {date}. 요건은 바뀔 수 있으니 지원 전 공식 페이지를 한 번 더 확인하세요.",
  verify_warn_title: "공식 확인 필요 · {school} {major}",
  verify_warn_body: "이 전공 요건은 아직 공식 출처와 대조를 마치지 않았습니다. 아래 목록은 참고용이며, 지원 전 학교 공식 페이지에서 반드시 확인하세요.",
  official_source: "공식 출처 보기",
  sec_required: "필수 과목",
  sec_required_sub: "지원 전까지 이수해야 하는 과목이에요.",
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
  pass_body: "진단 무제한, 학교 비교, 학기별 로드맵, 마감·변경 알림, 에세이 전략 1곳.",
  pass_price: "<b>가격 미확정</b>",
  pass_cta: "가격 자세히 보기",
  act_roadmap: "학기별 로드맵 보기", act_other_school: "다른 학교도 진단하기 (무료 최대 3곳)",
  act_explore_major: "이 학교 전공 요건 더 보기", act_redo_courses: "들은 과목 바꿔서 다시 진단",
  result_saved_note: "결과는 이 기기에만 저장됩니다.",
  free_limit_title: "무료 진단은 목표 3곳까지입니다",
  free_limit_body: "이미 3곳을 진단하셨어요. 유료 기능이 출시되면 무제한으로 진단할 수 있습니다. 지금은 아래에서 출시 알림을 신청할 수 있어요.",
  explore_title: "학교·전공 탐색",
  explore_sub: "학교를 고르면 그 학교의 전공만 보여드려요. 검증 완료 배지는 공식 출처와 대조한 전공에만 붙습니다.",
  explore_search_ph: "학교 이름 검색",
  explore_empty: "검색 결과가 없습니다. 다른 이름으로 검색해 보세요.",
  explore_verified_sub: "검증 완료 전공 {n}개",
  explore_no_verified_sub: "전공 요건 공식 확인 필요",
  back_schools: "← 학교 목록으로",
  detail_deadline: "가을 학기 지원 마감", detail_rate: "편입 합격률", detail_gpa: "합격자 GPA",
  detail_source: "통계 출처", detail_official_page: "이 학교 요건 페이지 보기",
  detail_diagnose: "이 전공으로 무료 진단하기",
  detail_no_req_data: "이 전공은 공식 출처와 대조한 과목 목록이 아직 없습니다. 학교 공식 페이지에서 확인해 주세요.",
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
  monthly_f1: "유료 기능과 같은 기능", monthly_f2: "장기 준비생용, 언제든 해지",
  waitlist_cta: "출시 알림 신청하기 (이메일)",
  pricing_note: "유료 기능은 출시 준비 중입니다. 지금은 무료 진단만 이용할 수 있고, 결제는 진행되지 않습니다.<br>합격 보장은 하지 않습니다. 검증 완료로 표시한 정보는 공식 출처와 대조한 날짜를 함께 보여드리며, 요건 변경 감시는 아직 제공하지 않습니다.",
  faq_title: "자주 묻는 질문",
  faq1_q: "ASSIST랑 뭐가 다른가요?",
  faq1_a: "ASSIST는 캘리포니아 CC에서 UC/CSU로 가는 과목 연계표가 중심입니다. TransferCheck는 UC 외 대학까지 포함해 목표 학교·전공별 필수/권장 과목을 한 화면에서 비교하고, 내가 들은 과목 기준으로 빠진 것을 계산해 학기 로드맵까지 만듭니다. 검증된 항목은 공식 출처 링크를 함께 표시하니 원문 대조도 바로 됩니다.",
  faq2_q: "데이터가 틀리면 어떻게 되나요?",
  faq2_a: "검증 완료로 표시한 항목은 공식 출처와 대조한 날짜를 함께 보여줍니다. 표시 내용과 공식 출처가 다르면 문의 이메일로 알려주세요. 재대조 후 수정합니다. \"공식 확인 필요\"로 표시된 항목은 아직 대조 전이니 지원 전 학교 공식 페이지 확인이 필요합니다.",
  faq3_q: "합격을 보장하나요?",
  faq3_a: "보장하지 않습니다. 이 서비스가 하는 일은 빠진 필수 과목 때문에 지원 자격을 놓치는 일을 막는 것입니다. 합격 여부는 GPA, 에세이, 전체 지원자 풀 등 여러 요소로 결정됩니다.",
  faq4_q: "무료 진단만으로 충분하지 않나요?",
  faq4_a: "목표가 1~2곳이고 이미 과목 계획을 세웠다면 무료로 충분할 수 있습니다. 유료 기능는 목표 학교가 여러 곳이거나, 학기별 로드맵·마감 알림·요건 변경 알림까지 한 번에 관리하고 싶을 때를 위한 것입니다.",
  essay_title: "에세이 전략 안내",
  essay_sub: "에세이 기능은 유료 기능에 포함되어 출시될 예정입니다. 지금은 무료 진단으로 필수 과목부터 확인하세요.",
  essay_status_title: "현재 상태: 출시 준비 중",
  essay_status_body: "아직 제공하지 않는 기능이라, 포함 예정 내용만 안내해요.",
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

  p1_term_q: "Target transfer term", term_2027_fall: "Fall 2027", term_2028_spring: "Spring 2028", term_2028_fall: "Fall 2028", term_later: "Later / undecided",
  p1_origin_title: "Your current school and residency", p1_origin_sub: "Requirements differ by your current school and residency. You can choose 'Not sure'.",
  p1_origin_school: "Current school name (optional)", p1_origin_school_ph: "e.g. Santa Monica College",
  p1_origin_state: "State of your current school", state_ca: "California", state_tx: "Texas", state_other_us: "Another U.S. state", state_outside: "Outside the U.S.",
  p1_residency_q: "Residency for the target school's state", res_in: "Resident of that state", res_out: "Out-of-state", res_intl: "International student (F-1 etc.)", res_unknown: "Not sure",
  p1_credits_q: "Credits completed, semester units, incl. planned (optional)", p1_credits_ph: "e.g. 60",
  p1_gpa_exact_q: "Exact GPA (optional; or pick a range)", p1_gpa_exact_ph: "e.g. 3.72",
  p1_gpa_or_range: "If you don't know the exact number, pick a range",
  p1_seg_direct: "Check manually", p1_seg_transcript: "Upload transcript (unofficial)",
  p1_transcript_soon: "Transcript upload is in preparation. Please check manually for now. When it opens, only courses you confirm in the review table will count.",
  st_done: "Done", st_planned: "Planned", st_missing: "Not taken", st_unknown: "Not sure",
  p1_course_sub: "For each course pick Done, Planned, Not taken, or Not sure. Unanswered courses stay unconfirmed.",
  p1_ladder_q: "How far have you gone?", p1_ladder_none: "Not started",
  p1_search_add_q: "Add a course not in the list", p1_search_add_ph: "Course name", p1_search_add_btn: "Add as completed",
  state_select_ph: "Select a state", p1_ladder_each: "How far have you gone? Pick each course separately.",
  lab_q: "Did you also take the lab?", lab_yes: "Lab done", lab_no: "Lab not taken", lab_unknown: "Not sure",
  add_match_title: "These target-school courses look similar. Pick the right one.",
  add_match_keep: "None of these, add as typed", add_match_cancel: "Cancel",
  add_added_as: "{input} counted as {matched} (done).", add_lab_only: "{matched} lab marked done. Pick the lecture status above separately.",
  add_unmatched: "Added {input} as typed. Whether it matches a target-school course needs checking.",
  custom_added_title: "Courses you added", custom_unmatched_tag: "Needs checking",
  reason_lab_missing: "A course that requires a lab has no confirmed lab completion.",
  reason_same_state: "Your current school and the target school are in the same state. Residency follows your residency answer.",
  err_credits: "Enter credits completed as a number from 0 to 200.",
  comp_title: "Competitiveness check", comp_sub: "Beyond the requirements: your GPA, upper courses, activities, and essay preparation. Only items with a published admitted range are compared with it.",
  comp_gpa: "GPA", comp_upper: "Upper / recommended courses", comp_ec: "Activities (EC)", comp_essay: "Essay preparation",
  comp_strong: "Strong", comp_ok: "Solid", comp_weak: "Needs work", comp_unknown: "Not checked", comp_na: "N/A",
  comp_gpa_range: "Your GPA {mine} · admitted middle 50% {range}", comp_gpa_no_range: "This school does not publish an admitted GPA range, so we do not show a position. Compared only with the minimum {min}.",
  comp_gpa_no_range_nomin: "This school does not publish an admitted GPA range, so we do not show a position.",
  comp_gpa_next: "Raising grades in your remaining terms is the most direct fix.",
  comp_upper_count: "{done}/{total} done or planned", comp_upper_missing: "Upper courses not yet taken: {list}",
  comp_upper_none: "This major has no official recommended/upper course list.", comp_upper_next: "Covering upper courses lifts competitiveness beyond meeting requirements.",
  comp_ec_notyet: "Activity depth is not entered yet. Duration, role, and major relevance feed the verdict.",
  comp_ec_weak_next: "Stay with one activity longer and grow your role or major relevance.",
  comp_ec_ok_next: "Activity depth is confirmed. Note concrete scenes you can use in essays.",
  comp_essay_notyet: "Essay preparation is not entered yet. Topic and draft status feed the verdict.",
  comp_essay_weak_next: "Settle a topic and get to a first draft.",
  comp_essay_ok_next: "Preparation is confirmed. What remains is revision.",
  comp_check_btn: "Check",
  add_match_none: "No similar target-school course found. Adding as typed marks it as needing checking.",
  aha_unknown_only: "Confirming {n} unconfirmed courses will sharpen the verdict.",
  reason_credits_below: "Credits incl. planned ({credits}) are below the {min} minimum.",
  comp_upper_unknown: "{n} unconfirmed upper courses are not counted as not taken.",
  p1_trap_title: "One quick check on course types", trap_physics: "Was your physics calculus-based?", trap_chem: "Did your chemistry include a lab?", trap_cs: "Was your programming course in C++ or Java?", trap_stats: "Was your statistics calculus-based?",
  ans_yes: "Yes", ans_no: "No", ans_unknown: "Not sure",
  p1_cbelow_q: "Any grade of C or below in a required course?",
  p1_english_title: "English and test requirements", p1_english_sub: "English rules differ by school. Some schools need no score, some set a minimum, and some accept composition coursework instead.",
  p1_comp_q: "Have you completed English Composition with the required grade?", comp_two: "Two courses done", comp_one: "One course done", comp_none: "Not completed",
  p1_test_q: "English test score (if any)", test_none: "None / not taken yet",
  p1_sat_q: "SAT score (this school may require it for transfers)", sat_none: "None",
  grade_A: "Your profile matches admitted students", grade_B: "Well worth applying", grade_C: "Not easy, but worth a shot", grade_D: "Realistically a long shot", grade_E: "Meet the eligibility requirements first",
  grade_range: "Between {a} and {b} for now", grade_none_title: "No readiness level yet",
  grade_none_body: "We haven't finished checking this major against official sources, so there's no readiness level yet. Use the checks below.", grade_hold_title: "Too many unconfirmed items for a grade yet", grade_hold_body: "This major is verified. Confirming the open items will narrow your result.", p2_grade_hold: "Held: items unconfirmed",
  grade_not_prob: "This level is not an admission probability. It is your readiness against official requirements and published admitted-student levels.",
  sched_possible: "Timeline: feasible", sched_tight: "Timeline: tight", sched_impossible: "Timeline: not feasible this cycle", sched_unknown: "Timeline: term undecided",
  aha_deadline: "About {terms} terms left until the deadline. Of the {n} missing required courses, start with {course} to keep the sequence.",
  aha_all_met: "Required courses are covered. GPA position and recommended courses now decide competitiveness.",
  aha_gate: "Check the eligibility requirements first: {reason}",
  gate_title: "Eligibility requirements", gate_gpa: "Minimum GPA", gate_required: "Required courses", gate_english: "English requirement", gate_credits: "Credits",
  gate_ok: "Met", gate_planned: "Met if planned", gate_fail: "Not met", gate_unknown: "Unconfirmed",
  reason_gpa_below_range: "Your GPA is below the published admitted middle range ({range}).", reason_gpa_range_straddle: "Your GPA range straddles the admitted middle range ({range}) floor. An exact GPA settles the position.",
  reason_gpa_in_range: "Your GPA is inside the published admitted middle range ({range}).",
  reason_gpa_above_range: "Your GPA is above the published admitted middle range ({range}).",
  reason_gpa_gate_fail: "Your GPA is below this school's minimum of {min}.",
  reason_required_missing: "{n} required courses are still not taken.",
  reason_major_closed: "This major is currently closed to external transfer students. Check the official page for any reopening before applying.",
  reason_required_planned: "Required courses are covered including planned ones.",
  reason_required_done: "All required courses are completed.",
  reason_rec_gap: "Only {done}/{total} recommended/upper courses are covered.",
  reason_rec_done: "Recommended and upper courses are well covered.",
  reason_ccc: "California community college students get priority review for UC transfer.",
  reason_unknown: "Unconfirmed items ({n}) could change the level.",
  reason_cbelow: "A C-or-below grade in a required course may need a retake review.",
  reason_trap: "Some course-type checks are unresolved, so recognition could differ.",
  up_gpa: "Raising your GPA into the admitted middle range could lift you one grade.",
  up_required: "Locking the missing required courses into your plan could lift you one grade.", up_lab: "Confirming lab completion will sharpen the verdict.",
  up_rec: "Covering recommended/upper courses could lift you one grade.",
  up_unknown: "Confirming the unconfirmed items will pin down the grade.",
  up_none: "Completing your planned courses as scheduled matters most now.",
  unknown_n: "{n} unconfirmed", m1_title: "Check recommended courses too", m1_desc: "Fill in recommended-course status to sharpen the competitiveness check.", m1_cta: "Continue", m1_back: "Back to result",
  module_soon: "Coming next", module_soon_desc: "Grade, activity, and essay checks open in the next stage.",
  p2_modules_title: "Keep going to sharpen your result", p2_modules_sub: "We show how your result and its evidence change as you fill them in.",
  p2_m2_title: "Check course grades", p2_m2_desc: "Pick only courses below a B. We estimate your prerequisite GPA treating the rest as B or better.",
  p2_m2_none: "No courses below a B", p2_m2_done: "Grades checked", p2_prereq_gpa: "Estimated prerequisite GPA {gpa} (an estimate: picked courses count as C, the rest as B)",
  p2_m3_title: "Check activities", p2_m3_desc: "Tell us the kind, duration, and your role. We do not judge how good they are.",
  p2_m3_not_needed: "This school does not use an activity list in review, so skipping this does not affect your result.",
  p2_ec_q: "What have you done? (pick any)", ec_research: "Research / lab", ec_tutor: "Tutoring / teaching", ec_club: "Clubs / student government", ec_work: "Work / internship", ec_volunteer: "Volunteering", ec_competition: "Competitions / projects", ec_none: "Nothing notable yet",
  p2_ec_duration_q: "Longest activity duration", ec_dur_short: "Under one term", ec_dur_term: "One term to a year", ec_dur_long: "Over a year",
  p2_ec_role_q: "Your role", ec_role_member: "Participant", ec_role_leader: "Leader / organizer", ec_role_founder: "Founder / lead",
  p2_ec_related_q: "Is any activity related to your target major?",
  p2_m4_title: "Check essay and recommendation readiness", p2_m4_title_essay: "Check essay readiness", p2_m4_desc: "We do not judge writing quality. We only check topic and preparation status.",
  p2_essay_topic_q: "Have you picked an essay topic?", essay_topic_yes: "Topic picked", essay_topic_no: "Not yet",
  p2_essay_why_q: "Can you write specifically about why this school?",
  p2_essay_status_q: "Writing status", essay_st_none: "Not started", essay_st_draft: "Draft exists", essay_st_revised: "Revising / done",
  p2_essay_feedback_q: "Has someone read it and given feedback?",
  p2_rec_q: "Do you have a recommender lined up?", rec_yes: "Yes", rec_asking: "Asking now", rec_no: "Not yet",
  p2_module_save: "Save and see result", p2_feedback_changed: "Saved. Your result moved from {before} to {after}.", p2_feedback_same: "Saved. The result is the same, with clearer evidence behind it.", p2_feedback_firm: "Saved. Your result range has narrowed to {after}.",
  p2_compare_title: "Compare verified schools", p2_compare_desc: "We only compare schools where this major is verified. Schools with a different verification status are left out of the course comparison.",
  p2_compare_cta: "See comparison", p2_compare_missing: "Missing required", p2_compare_grade: "Readiness", p2_compare_blocked: "No verified version of this major to compare yet. We can let you know when verification finishes.",
  p2_unlocks_title: "Courses that unlock schools", p2_unlocks_body: "{course} is still a missing required course at {n} schools.",
  p2_whatif_title: "What if you take this course?", p2_whatif_desc: "Tap a missing required course to preview it as planned. Your actual answers do not change.",
  p2_whatif_result: "With {course} planned, your result shows {after} instead of {before}.",
  p2_transcript_title: "Upload transcript (unofficial)", p2_transcript_desc: "Paste course lines copied from your student portal. Number patterns that look like student IDs or birthdates are masked on this device first, and the original is never stored.",
  p2_transcript_ph: "e.g. MATH 151 Calculus I 4.0 A", p2_transcript_parse: "Read courses", p2_transcript_confirm_title: "Confirm the courses we read",
  p2_transcript_confirm_desc: "Pick only the lines that are correct. Nothing is applied automatically.", p2_transcript_apply: "Apply picked courses",
  p2_transcript_none: "We could not find course lines. Paste lines that include a course code and a grade.",
  p2_transcript_file_note: "Uploading a file is in preparation. For now, copy your transcript text and paste it here.",
  p2_transcript_applied: "Applied {n} courses as completed. Please finish the course-type questions on the direct-check screen.",
  p2_micro_title: "Want a quick first look?", p2_micro_sub: "Answer three things for a rough position. Your detailed result comes from the full check.",
  p2_micro_gpa_q: "Current GPA range", p2_micro_req_q: "How much of the required coursework have you done?", micro_req_all: "Almost all", micro_req_half: "About half", micro_req_few: "A lot remains", micro_req_unknown: "Not sure",
  p2_micro_term_q: "Target transfer term", p2_micro_cta: "See my rough position", p2_micro_result_title: "Your rough position",
  p2_micro_strong: "Your GPA and coursework look close to this school's level. Run the full check to see if anything is missing.",
  p2_micro_mid: "You look within range to aim for it. How many required courses are missing is the key question.",
  p2_micro_weak: "At this range, building preparation comes first. The full check shows what to fill first.",
  p2_micro_unknown: "There is not enough information even for a rough position. The full check walks through it step by step.",
  p2_micro_full: "Run the full check", p2_micro_note: "This is an estimate from three answers. It is not a grade.",
  p2_share_title: "Share a progress card", p2_share_desc: "It only includes your target school and required-course progress. No GPA, no grade, no missing course names.",
  p2_share_optin: "I agree to create a share card", p2_share_make: "Create card", p2_share_copy: "Copy text", p2_share_copied: "Copied.",
  p2_share_text: "Preparing to transfer to {school} {major} · {done}/{total} required courses done · Checked with TransferCheck",
  p2_ics_title: "Add a calendar check-in", p2_ics_desc: "Download a calendar file for a check-in before your target term. It is not the school's official deadline, so confirm dates on the official page.",
  p2_ics_btn: "Download calendar file", p2_alert_title: "Get launch updates", p2_alert_desc: "We will let you know when paid features open. Requirement-change monitoring is not available yet.",
  reason_ec_weak: "Activity preparation is still thin. More duration or responsibility would strengthen the evidence.", reason_ec_ok: "Activity duration and role are confirmed.",
  reason_essay_weak: "Essay topic and draft preparation are not there yet.", reason_essay_ok: "Essay preparation status is confirmed.", reason_gpa_competitive: "Below the competitive GPA guideline ({min}) for engineering applicants.",
  reason_rec_weak: "Recommendation preparation is not there yet.", reason_grades_below: "{n} required courses are below a B.",

  diff_only_note: "Courses you already confirmed are hidden. Just check the new ones.",
  done_folded: "{n} courses already confirmed",
  r_term: "Target term", r_origin: "Current school", r_residency: "Residency", r_credits: "Credits",
  err_gpa_exact: "Enter GPA as a number between 0 and 4.0.",
  skip: "Skip to content",
  nav_diagnosis: "Free check", nav_explore: "Explore schools", nav_pricing: "Pricing", nav_essay: "Essay guide",
  lang_label: "Language",
  footer_schools: "Transfer requirements by school", footer_terms: "Terms of service", footer_privacy: "Privacy policy",
  footer_refund: "Refund & cancellation", footer_contact: "Contact: kimhamin060307@gmail.com",
  footer_note: "TransferCheck is a reference tool and does not guarantee admission. Requirements marked verified were checked against official sources on the date shown; everything else is marked as needing an official check. Always confirm final requirements on the university's official page before applying. All university names are trademarks of their owners; TransferCheck is not affiliated with these universities.",
  home_eyebrow: "U.S. college transfer school match & prerequisite check",
  home_h1: "Don't lose your eligibility<br>over a <em>missing prerequisite</em>.",
  home_lead: "See how many required courses you still need for your target university and major.",
  home_cta: "Start the free check",
  home_trust: "No sign-up needed · diagnosis and school matching are free for now<br>The <b>Verified</b> badge only appears on majors checked against official sources",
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
  how2_t: "Check the courses you've taken", how2_d: "We only list courses related to your target major's requirements — just check what you've taken.",
  how3_t: "See what's missing and what's next", how3_d: "Required, recommended, and met courses are separated, with the official source link and verification date.",
  verify_explain: "The <b>Verified</b> badge only appears on major requirements checked directly against official university pages, together with the source link and verification date. Majors not yet checked are marked <b>Official check needed</b> — we show only what we checked.",
  badge_verified: "Verified", badge_needs: "Official check needed",
  verified_majors_exist: "Has verified majors",
  back: "Back", next: "Next",
  chapter_situation: "Your situation", chapter_target: "Target", chapter_courses: "Courses taken", chapter_review: "Review",
  q1_title: "Where are you studying now?", q1_sub: "Just pick the type first. The school name is optional in a later step.",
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
  gpa_why: "Separate from missing courses, the result compares your range with the admitted-student GPA range when the school publishes one. An exact number makes your position clearer.",
  gpa_none: "Not yet",
  q5_title: "Which courses have you already taken?",
  q5_sub: "Only courses related to {school} {major} requirements. Include courses in progress.",
  chip_required: "Required", chip_recommended: "Recommended",
  live_none: "Nothing selected yet. If you haven't taken any, just continue.",
  live_met: "So far you've met <b>{met} of {total} required</b> items. Your result shows what's missing.",
  q5_no_data_title: "No requirement data for this major yet",
  q5_no_data_body: "We don't have a course list checked against the official source, so instead of asking about your courses, the result page explains how to verify directly. We show only what we checked.",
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
  pass_body: "Unlimited checks, term-by-term roadmap, school comparison, essay strategy for one school, deadline alerts, verification-update alerts for your major, and a course checklist.",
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
  detail_no_req_data: "We don't yet have a course list for this major checked against the official source. We show only what we checked — please check the university's official page.",
  stats_note: "Admit rates and GPA come from statistics the school publishes; figures can differ by major. Unpublished items are not shown.",
  roadmap_title: "Term-by-term roadmap",
  roadmap_sub: "An example layout for {school} {major}, missing required courses first.",
  semester_n: "Term {n}",
  roadmap_empty: "No required courses are missing — only recommended ones remain, or everything is met.",
  roadmap_note: "Ordering follows typical prerequisite sequences and is an example. Confirm actual term offerings and prerequisites in your current school's catalog. Spreading required courses across terms is safer than stacking them.",
  roadmap_need_target: "The roadmap is built from a check result. Run the free check first.",
  pricing_title: "The check is free.<br>Pay only for the prep season.",
  pricing_sub: "Transfer prep has a season. Use the pass for the 3 application months instead of subscribing all year.",
  plan_free: "Free check", plan_free_amount: "<b>$0</b>",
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
  pricing_note: "Paid features are in preparation. Only the free check is available now, and no payment is processed.<br>Admission is not guaranteed. Verified information shows the date it was checked against the official source, and requirement-change monitoring is not available yet.",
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
  essay_status_body: "This isn't available yet, so here's only what's planned.",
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

  p1_term_q: "目标转学学期", term_2027_fall: "2027 秋季", term_2028_spring: "2028 春季", term_2028_fall: "2028 秋季", term_later: "更晚 / 未定",
  p1_origin_title: "告诉我们你现在就读的学校", p1_origin_sub: "要求与优先顺序因现在就读的学校和居民身份而异。不确定可选“不确定”。",
  p1_origin_school: "现在就读学校名称（可选）", p1_origin_school_ph: "例如 Santa Monica College",
  p1_origin_state: "现在学校所在州", state_ca: "加利福尼亚", state_tx: "德克萨斯", state_other_us: "美国其他州", state_outside: "美国以外",
  p1_residency_q: "相对于目标学校所在州，你的居民身份是？", res_in: "该州居民", res_out: "外州居民", res_intl: "国际学生（F-1 等）", res_unknown: "不确定",
  p1_credits_q: "已修学分（semester 学分，含计划，可选）", p1_credits_ph: "例如 60",
  p1_gpa_exact_q: "GPA 精确数字（可选；或选区间）", p1_gpa_exact_ph: "例如 3.72",
  p1_gpa_or_range: "不知道精确数字就选区间",
  p1_seg_direct: "手动勾选", p1_seg_transcript: "上传成绩单（非官方）",
  p1_transcript_soon: "成绩单上传正在准备中。现在请手动勾选。开放后，只有你在确认表中确认的课程才会计入。",
  st_done: "已完成", st_planned: "计划中", st_missing: "未修", st_unknown: "不确定",
  p1_course_sub: "每门课选已完成、计划中、未修或不确定。未选的课程保持未确认。",
  p1_ladder_q: "你修到哪一步了？", p1_ladder_none: "还没开始",
  p1_search_add_q: "添加列表中没有的课程", p1_search_add_ph: "课程名称", p1_search_add_btn: "添加为已完成",
  state_select_ph: "选择州", p1_ladder_each: "你修到哪一步了？请逐门选择。",
  lab_q: "实验课（lab）也修了吗？", lab_yes: "实验已完成", lab_no: "实验未修", lab_unknown: "不确定",
  add_match_title: "以下是与你输入相近的目标学校课程，请选正确的。",
  add_match_keep: "都不对，按输入名称添加", add_match_cancel: "取消",
  add_added_as: "{input} 已按 {matched}（已完成）计入。", add_lab_only: "{matched} 的 lab 已标为完成。理论课状态请在上方另选。",
  add_unmatched: "已按输入添加 {input}。是否与目标学校课程相同需要确认。",
  custom_added_title: "你添加的课程", custom_unmatched_tag: "需要确认",
  reason_lab_missing: "有要求实验课的课程尚未确认 lab 完成。",
  reason_same_state: "你现在的学校与目标学校在同一个州。居民身份以你的居民身份回答为准。",
  err_credits: "已修学分请输入 0 到 200 之间的数字。",
  comp_title: "竞争力检查", comp_sub: "不止看必修要求：看 GPA、进阶课程、活动和文书准备。只有官方公布录取范围的项目才与该范围比较。",
  comp_gpa: "GPA", comp_upper: "进阶·推荐课程", comp_ec: "活动 (EC)", comp_essay: "文书准备",
  comp_strong: "强", comp_ok: "尚可", comp_weak: "需补强", comp_unknown: "未确认", comp_na: "不适用",
  comp_gpa_range: "你的 GPA {mine} · 录取范围 {range}", comp_gpa_no_range: "该校未官方公布录取 GPA 范围，因此不显示位置。只与最低标准 {min} 比较。",
  comp_gpa_no_range_nomin: "该校未官方公布录取 GPA 范围，因此不显示位置。",
  comp_gpa_next: "提高剩余学期的成绩是最直接的补强。",
  comp_upper_count: "已修·计划 {done}/{total} 门", comp_upper_missing: "尚未修的进阶课程：{list}",
  comp_upper_none: "该专业没有官方推荐·进阶课程列表。", comp_upper_next: "补上进阶课程能在满足必修之外提升竞争力。",
  comp_ec_notyet: "尚未输入活动深度。时长·角色·专业相关性会进入判定。",
  comp_ec_weak_next: "把一项活动做久，并提升角色或专业相关性。",
  comp_ec_ok_next: "活动深度已确认。整理可用于文书的具体场景。",
  comp_essay_notyet: "尚未输入文书准备状态。主题·初稿情况会进入判定。",
  comp_essay_weak_next: "先定主题，并写到初稿阶段。",
  comp_essay_ok_next: "准备状态已确认，剩下的是修改打磨。",
  comp_check_btn: "去确认",
  add_match_none: "没有找到相近的目标学校课程。按输入添加会标为需要确认。",
  aha_unknown_only: "确认 {n} 门未确认课程后判定会更准确。",
  reason_credits_below: "已修学分（含计划）{credits} 未达到最低 {min} 学分。",
  comp_upper_unknown: "{n} 门未确认的进阶课程未按未修计算。",
  p1_trap_title: "确认一下课程类型", trap_physics: "你的物理是微积分基础（calculus-based）吗？", trap_chem: "你的化学包含实验（lab）吗？", trap_cs: "你的编程课语言是 C++ 或 Java 吗？", trap_stats: "你的统计是微积分基础吗？",
  ans_yes: "是", ans_no: "否", ans_unknown: "不确定",
  p1_cbelow_q: "必修课中有 C 或以下成绩吗？",
  p1_english_title: "英语与考试条件确认", p1_english_sub: "每所学校的英语要求都不同：有的不需要成绩，有的设有最低分数，有的可以用写作课替代。",
  p1_comp_q: "你是否以达标成绩修完英语写作（English Composition）？", comp_two: "已修 2 门", comp_one: "已修 1 门", comp_none: "未修",
  p1_test_q: "英语考试分数（如有）", test_none: "无 / 还没考",
  p1_sat_q: "SAT 分数（该校转学也可能要求）", sat_none: "无",
  grade_A: "与录取学生水平相符", grade_B: "很值得申请", grade_C: "不容易，但值得一试", grade_D: "现实来看希望较小", grade_E: "先补齐资格要求",
  grade_range: "看起来在 {a}~{b} 之间", grade_none_title: "暂不给出等级",
  grade_none_body: "该专业尚未完成官方来源核对，因此暂不给出等级。请参考下方各项。", grade_hold_title: "未确认项较多，暂不给出等级", grade_hold_body: "该专业已完成核实。确认未确认项后，结果范围会缩小。", p2_grade_hold: "暂缓：未确认项较多",
  grade_not_prob: "该等级不是录取概率，而是相对于官方要求和已公布录取水平的准备状态。",
  sched_possible: "日程：可行", sched_tight: "日程：紧张", sched_impossible: "日程：本周期不可行", sched_unknown: "日程：学期未定",
  aha_deadline: "距离截止约剩 {terms} 个学期。缺的 {n} 门必修中，先从 {course} 开始才能保持顺序。",
  aha_all_met: "必修课已补齐。现在 GPA 位置和推荐课决定竞争力。",
  aha_gate: "先确认资格要求：{reason}",
  gate_title: "资格要求", gate_gpa: "最低 GPA", gate_required: "必修课", gate_english: "英语条件", gate_credits: "学分",
  gate_ok: "已满足", gate_planned: "计划满足", gate_fail: "未满足", gate_unknown: "未确认",
  reason_gpa_below_range: "你的 GPA 低于已公布的录取中间区间（{range}）。", reason_gpa_range_straddle: "你输入的 GPA 区间跨在录取中间区间（{range}）下限上。输入准确 GPA 后位置即可确定。",
  reason_gpa_in_range: "你的 GPA 在已公布的录取中间区间（{range}）内。",
  reason_gpa_above_range: "你的 GPA 高于已公布的录取中间区间（{range}）。",
  reason_gpa_gate_fail: "你的 GPA 低于该校最低标准 {min}。",
  reason_required_missing: "还有 {n} 门必修课未修。",
  reason_major_closed: "该专业目前不接收外部转学生。申请前请在官方页面确认是否重新开放。",
  reason_required_planned: "含计划课程在内，必修课已覆盖。",
  reason_required_done: "必修课已全部修完。",
  reason_rec_gap: "推荐/高阶课只覆盖了 {done}/{total} 门。",
  reason_rec_done: "推荐和高阶课覆盖得很好。",
  reason_ccc: "加州社区学院学生在 UC 转学中享有优先审核。",
  reason_unknown: "{n} 个未确认项可能改变等级。",
  reason_cbelow: "必修课有 C 或以下成绩，可能需要重修评估。",
  reason_trap: "有些课程类型未确认，认可与否可能不同。",
  up_gpa: "把 GPA 提升到录取中间区间，可能上升一级。",
  up_required: "把缺的必修课确定进计划，可能上升一级。", up_lab: "确认实验课完成情况后判定会更准确。",
  up_rec: "补齐推荐/高阶课，可能上升一级。",
  up_unknown: "确认未确认项后等级即可确定。",
  up_none: "现在最重要的是按计划修完计划课程。",
  unknown_n: "未确认 {n} 项", m1_title: "继续确认推荐课程", m1_desc: "填写推荐课状态，让竞争力判定更精确。", m1_cta: "继续", m1_back: "返回结果",
  module_soon: "接下来开放", module_soon_desc: "成绩、活动、文书确认将在下一阶段开放。",
  p2_modules_title: "继续确认，结果会更准确", p2_modules_sub: "填写后会告诉你结果与依据如何变化。",
  p2_m2_title: "确认课程成绩", p2_m2_desc: "只选低于 B 的课程，其余按 B 以上估算先修课 GPA。",
  p2_m2_none: "没有低于 B 的课程", p2_m2_done: "成绩已确认", p2_prereq_gpa: "先修课 GPA 估算值 {gpa}（估算：所选课程按 C，其余按 B）",
  p2_m3_title: "确认活动经历", p2_m3_desc: "只需告诉我们活动类型、时长和你的角色，不评判好坏。",
  p2_m3_not_needed: "这所学校不把活动列表作为审核要素，不填也不影响结果。",
  p2_ec_q: "你参加过哪些活动？（可多选）", ec_research: "研究·实验", ec_tutor: "辅导·教学", ec_club: "社团·学生会", ec_work: "工作·实习", ec_volunteer: "志愿服务", ec_competition: "竞赛·项目", ec_none: "暂无特别活动",
  p2_ec_duration_q: "持续最久的活动时长", ec_dur_short: "不到一学期", ec_dur_term: "一学期到一年", ec_dur_long: "一年以上",
  p2_ec_role_q: "担任的角色", ec_role_member: "参与者", ec_role_leader: "负责人·组织者", ec_role_founder: "创办·主导",
  p2_ec_related_q: "有与目标专业相关的活动吗？",
  p2_m4_title: "确认文书与推荐信准备情况", p2_m4_title_essay: "确认文书准备情况", p2_m4_desc: "不评判文笔，只确认素材与准备状态。",
  p2_essay_topic_q: "文书素材定了吗？", essay_topic_yes: "已定素材", essay_topic_no: "还没定",
  p2_essay_why_q: "能具体写出选择这所学校的理由吗？",
  p2_essay_status_q: "写作状态", essay_st_none: "还没开始", essay_st_draft: "已有初稿", essay_st_revised: "修改中·已完成",
  p2_essay_feedback_q: "请别人读过并给意见了吗？",
  p2_rec_q: "推荐人定了吗？", rec_yes: "已定", rec_asking: "正在沟通", rec_no: "还没有",
  p2_module_save: "保存并查看结果", p2_feedback_changed: "已保存。结果从 {before} 变为 {after}。", p2_feedback_same: "已保存。结果不变，但依据更清楚了。", p2_feedback_firm: "已保存。结果范围已缩小为 {after}。",
  p2_compare_title: "比较已核实的学校", p2_compare_desc: "只比较该专业已完成官方核实的学校，核实状态不同的学校不纳入课程比较。",
  p2_compare_cta: "查看比较表", p2_compare_missing: "缺少的必修课", p2_compare_grade: "准备状态", p2_compare_blocked: "该专业尚无已核实版本可比较。核实完成后可通知你。",
  p2_unlocks_title: "多所学校共同缺少的课程", p2_unlocks_body: "{course} 是 {n} 所学校仍缺少的必修课。",
  p2_whatif_title: "如果修这门课会怎样？", p2_whatif_desc: "点一门缺少的必修课，预览设为计划修读后的变化。实际答案不会改变。",
  p2_whatif_result: "把 {course} 设为计划修读后，结果显示为 {after}（原来是 {before}）。",
  p2_transcript_title: "上传成绩单（非官方）", p2_transcript_desc: "粘贴从学生系统复制的课程行。疑似学号·出生日期的数字会先在本机遮蔽，原文不保存。",
  p2_transcript_ph: "例：MATH 151 Calculus I 4.0 A", p2_transcript_parse: "读取课程", p2_transcript_confirm_title: "请确认读取的课程",
  p2_transcript_confirm_desc: "只选正确的行，不会自动应用。", p2_transcript_apply: "应用所选课程",
  p2_transcript_none: "没有找到课程行。请粘贴包含课程代码和成绩的行。",
  p2_transcript_file_note: "文件上传方式正在准备中。现在请复制成绩单内容粘贴到这里。",
  p2_transcript_applied: "已把 {n} 门课设为已完成。请在直接勾选页面补完课程类型问题。",
  p2_micro_title: "先快速看一下？", p2_micro_sub: "回答三项即可先看大致位置，详细结果来自完整诊断。",
  p2_micro_gpa_q: "当前 GPA 区间", p2_micro_req_q: "目标专业必修课修了多少？", micro_req_all: "几乎修完", micro_req_half: "大约一半", micro_req_few: "还剩很多", micro_req_unknown: "不太清楚",
  p2_micro_term_q: "目标转学学期", p2_micro_cta: "查看大致位置", p2_micro_result_title: "你的大致位置",
  p2_micro_strong: "GPA 与课程准备看起来接近该校水平。用完整诊断确认是否还有缺口。",
  p2_micro_mid: "看起来在可冲刺的区间，关键是还缺几门必修课。",
  p2_micro_weak: "以目前区间，先补准备更重要。完整诊断会告诉你先补什么。",
  p2_micro_unknown: "信息不足，连大致位置也难判断。完整诊断会一步步确认。",
  p2_micro_full: "用完整诊断详细确认", p2_micro_note: "这是三项回答的估算，不是等级。",
  p2_share_title: "分享准备状态卡片", p2_share_desc: "只包含目标学校与必修课进度，不含 GPA、等级和缺少课程名称。",
  p2_share_optin: "同意创建分享卡片", p2_share_make: "创建卡片", p2_share_copy: "复制文字", p2_share_copied: "已复制。",
  p2_share_text: "正在准备转学 {school} {major} · 必修课完成 {done}/{total} · 用 TransferCheck 确认",
  p2_ics_title: "加入日历提醒", p2_ics_desc: "下载目标学期前的检查日程文件。这不是学校官方截止日，请在官方页面确认日期。",
  p2_ics_btn: "下载日历文件", p2_alert_title: "申请上线通知", p2_alert_desc: "付费功能开放时会通知你。要求变更监测尚未提供。",
  reason_ec_weak: "活动准备还比较薄，时长或角色积累后依据会更强。", reason_ec_ok: "活动时长与角色已确认。",
  reason_essay_weak: "文书素材与初稿准备还没到位。", reason_essay_ok: "文书准备状态已确认。", reason_gpa_competitive: "低于工程类竞争申请者 GPA 参考线（{min}）。",
  reason_rec_weak: "推荐信准备还没到位。", reason_grades_below: "有 {n} 门必修课低于 B。",

  diff_only_note: "之前诊断已确认完成的课程已折叠。只需确认不同的课程。",
  done_folded: "已确认完成 {n} 门课",
  r_term: "目标学期", r_origin: "现在学校", r_residency: "居民身份", r_credits: "学分",
  err_gpa_exact: "GPA 请输入 0~4.0 之间的数字。",
  skip: "跳到正文",
  nav_diagnosis: "免费诊断", nav_explore: "学校·专业探索", nav_pricing: "价格", nav_essay: "文书指南",
  lang_label: "语言选择",
  footer_schools: "各学校转学要求", footer_terms: "使用条款", footer_privacy: "隐私政策",
  footer_refund: "退款与取消政策", footer_contact: "咨询：kimhamin060307@gmail.com",
  footer_note: "TransferCheck 是参考工具，不保证录取。标有“已核实”的要求附有与官方来源核对的日期，其余标为“需官方确认”。申请前请务必在目标大学官方页面确认最终要求。所有大学名称均为其所有者的商标，TransferCheck 与这些大学无官方合作关系。",
  home_eyebrow: "美国大学转学选校推荐·先修课诊断",
  home_h1: "不要因为漏修先修课<br>而错过<em>申请资格</em>。",
  home_lead: "目标大学·专业所需的课程中，你还缺几门？",
  home_cta: "开始免费诊断",
  home_trust: "无需注册即可查看结果 · 目前诊断和学校推荐免费<br><b>已核实</b>标记只出现在与官方来源核对过的专业上",
  home_explore_link: "先查看各学校要求", home_pricing_link: "查看价格", home_resume: "查看上次诊断结果",
  home_explore_desc: "诊断前先查看各学校·专业的必修课与核实状态",
  home_pricing_desc: "查看免费诊断范围与申请季方案内容",
  home_essay_desc: "查看申请季方案计划包含的文书策略",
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
  verify_explain: "<b>已核实</b>标记只出现在与大学官方页面直接核对过的专业要求上，并附来源链接与核实日期。尚未核对的专业标为<b>需官方确认</b>，只展示已核实的内容。",
  badge_verified: "已核实", badge_needs: "需官方确认",
  verified_majors_exist: "有已核实专业",
  back: "返回", next: "下一步",
  chapter_situation: "我的情况", chapter_target: "目标", chapter_courses: "已修课程", chapter_review: "确认输入",
  q1_title: "你现在在哪里学习？", q1_sub: "先选类型即可。学校名称在后续步骤可选填。",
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
  gpa_why: "与缺少的课程无关，结果页会把你的区间与目标学校公布的录取者 GPA 区间（如有）对比。填精确数字，位置会更清楚。",
  gpa_none: "暂无",
  q5_title: "请选择你已经修过的课程",
  q5_sub: "只列出与 {school} {major} 要求相关的课程，正在修的也请包含。",
  chip_required: "必修", chip_recommended: "推荐",
  live_none: "尚未选择课程。如果一门都没修过，直接点下一步即可。",
  live_met: "目前已满足 <b>{total} 项必修要求中的 {met} 项</b>。结果页会显示缺少的课程。",
  q5_no_data_title: "该专业尚无要求数据",
  q5_no_data_body: "我们还没有与官方来源核对过的课程清单，因此不询问已修课程，结果页只说明如何自行确认。只展示已核实的内容。",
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
  pass_kicker: "申请季方案",
  pass_title: "目标学校增加、要求变更，都能应对。",
  pass_body: "无限次诊断、学期课程路线图、学校对比、1 所学校文书策略、截止提醒、目标专业核实更新提醒、申请课程清单，一次包含。",
  pass_price: "<b>价格未定</b>",
  pass_cta: "查看价格详情",
  act_roadmap: "查看学期路线图", act_other_school: "再诊断其他学校（免费最多 3 所）",
  act_explore_major: "查看该校更多专业要求", act_redo_courses: "修改已修课程重新诊断",
  result_saved_note: "结果只保存在此设备上。",
  free_limit_title: "免费诊断最多 3 个目标",
  free_limit_body: "你已诊断 3 个目标。申请季方案上线后可无限诊断。现在可在下方申请上线通知。",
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
  detail_no_req_data: "该专业尚无与官方来源核对过的课程清单。只展示已核实的内容，请在学校官方页面确认。",
  stats_note: "录取率与 GPA 来自学校公布的统计，各专业数值可能不同。未公布的项目不显示。",
  roadmap_title: "学期路线图",
  roadmap_sub: "以 {school} {major} 为准，优先安排缺少必修课的示例。",
  semester_n: "第 {n} 学期",
  roadmap_empty: "没有缺少的必修课，只剩推荐课或已全部满足。",
  roadmap_note: "顺序按一般先修关系排列，仅为示例。实际开课学期与先修要求请查当前学校课程目录。必修课分散到各学期比集中修读更稳妥。",
  roadmap_need_target: "路线图需基于诊断结果生成，请先进行免费诊断。",
  pricing_title: "诊断免费，<br>只为准备季付费。",
  pricing_sub: "转学准备有明确的季节。不必订阅一整年，只用申请季的 3 个月即可。",
  plan_free: "免费诊断", plan_free_amount: "<b>免费</b>",
  free_f1: "最多诊断 3 个目标学校·专业", free_f2: "查看缺少的必修·推荐课",
  free_f3: "已核实标记与官方来源链接", free_f4: "无需注册或付款信息即可开始",
  plan_season: "申请季方案", season_badge: "申请季推荐",
  season_amount: "<b>价格未定</b>",
  season_f1: "目标学校·专业无限次诊断", season_f2: "学期课程路线图与学校对比",
  season_f3: "包含 1 所学校文书策略", season_f4: "申请截止提醒、核实更新提醒",
  season_f5: "申请课程清单",
  plan_monthly: "月订阅", monthly_amount: "<b>价格未定</b>",
  monthly_f1: "与申请季方案功能相同", monthly_f2: "适合长期准备，可随时取消",
  waitlist_cta: "申请上线通知（邮件）",
  pricing_note: "付费功能正在准备中。目前只能使用免费诊断，不会进行任何付款。<br>不保证录取。标有“已核实”的信息附有与官方来源核对的日期，要求变更监测尚未提供。",
  faq_title: "常见问题",
  faq1_q: "与 ASSIST 有什么不同？",
  faq1_a: "ASSIST 以加州社区学院转入 UC/CSU 的课程对照表为中心。TransferCheck 涵盖 UC 以外的大学，在同一页面对比各学校·专业的必修/推荐课，根据已修课程计算缺少的课程，并生成学期路线图。已核实项目附官方来源链接，可直接核对原文。",
  faq2_q: "数据有误怎么办？",
  faq2_a: "标有“已核实”的项目附有与官方来源核对的日期。如与官方来源不一致，请通过咨询邮箱告知，我们会重新核对并修正。标为“需官方确认”的项目尚未核对，申请前请在学校官方页面确认。",
  faq3_q: "保证录取吗？",
  faq3_a: "不保证。本服务的作用是防止因漏修先修课而失去申请资格。录取与否取决于 GPA、文书、申请者整体水平等多种因素。",
  faq4_q: "只用免费诊断不够吗？",
  faq4_a: "如果目标只有 1~2 所且已制定课程计划，免费版可能足够。申请季方案适合目标学校较多，或想一并管理学期路线图、截止提醒与要求变更提醒的用户。",
  essay_title: "文书策略指南",
  essay_sub: "文书功能将包含在申请季方案中上线。现在请先用免费诊断确认先修课。",
  essay_status_title: "当前状态：准备中",
  essay_status_body: "该功能尚未开放，这里只介绍计划包含的内容。",
  essay_included_title: "申请季方案计划包含",
  essay_i1: "1 所目标学校文书策略（选题与结构设计）",
  essay_i2: "结合学校·专业要求的素材检查",
  essay_i3: "与申请截止日程一并管理",
  essay_honest: "这不是代写文书的服务，只帮助你用自己的话组织自己的经历。不保证录取。",
  essay_cta_diag: "先进行免费诊断",
  waitlist_subject: "[TransferCheck] 申请季方案上线通知申请",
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
  pass_kicker: "준비 중인 유료 기능", pass_price: "가격은 아직 확정되지 않았습니다. 출시되면 이메일로 알려드립니다.",
  pass_cta: "출시 알림 신청하기",
  free_limit_body: "이미 3곳을 진단하셨어요. 유료 기능이 출시되면 더 많은 목표를 관리할 수 있습니다. 지금은 아래에서 출시 알림을 신청할 수 있어요.",
  pricing_title: "진단은 무료입니다.<br>유료 기능은 준비 중이에요.",
  pricing_sub: "지금은 무료 진단만 이용할 수 있고 결제는 진행되지 않습니다. 아래에서 출시 알림을 신청하세요. 아직 확정된 가격은 아니에요.",
  plan_season: "지원 사이클 패스 (준비 중)", season_badge: "출시 준비 중",
  season_amount: "<b>가격 미확정</b>",
  season_f1: "목표 학교·전공 진단 무제한", season_f2: "다학교 비교와 학기별 로드맵",
  season_f3: "에세이 전략 1개 학교 포함", season_f4: "지원 마감·요건 변경·검증 업데이트 알림",
  season_f5: "신청 과목 체크리스트",
  plan_monthly: "학부모 리포트 (준비 중)", monthly_amount: "<b>가격 미확정</b>",
  monthly_f1: "목표·부족 과목·일정을 한 장으로 정리한 공유용 리포트", monthly_f2: "학생 진단 결과를 바탕으로 생성",
  pricing_note: "유료 기능은 출시 준비 중이며, 지금 신청하는 것은 출시 알림뿐입니다. 예약·우선권·할인은 제공하지 않고, 결제도 진행되지 않습니다.<br>합격 보장은 하지 않습니다. 검증 완료로 표시한 정보는 공식 출처와 대조한 날짜를 함께 보여드려요.",
  faq4_a: "목표가 1~2곳이고 이미 과목 계획을 세웠다면 무료로 충분할 수 있습니다. 준비 중인 유료 기능은 목표 학교가 여러 곳이거나, 비교·로드맵·마감 알림까지 한 번에 관리하고 싶을 때를 위한 것입니다.",
  essay_sub: "에세이 전략은 준비 중인 유료 기능에 포함될 예정입니다. 지금은 무료 진단으로 필수 과목부터 확인하세요.",
  essay_included_title: "유료 기능에 포함 예정",
  waitlist_subject: "[TransferCheck] 출시 알림 신청",
  waitlist_body: "안녕하세요. 유료 기능 출시 알림을 신청합니다.",
  pf_verified_title: "검증 완료 전공이에요",
  pf_verified_body: "공식 출처와 대조를 마친 요건으로 진단합니다. 검증일 {date}.",
  pf_unverified_title: "이 전공은 아직 공식 출처 대조 전이에요",
  pf_unverified_body: "아래 목록은 참고용이에요. 그대로 진행하거나, 검증 완료된 인접 전공으로 바꾸거나, 검증이 끝나면 알림을 받을 수 있어요.",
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
  wl_body: "새 기능이 준비되면 이메일로 알려드립니다. 이메일은 출시 알림 목적으로만 사용하고, 이메일 외 개인정보는 수집하지 않습니다. 예약이나 우선권은 제공하지 않습니다.",
  wl_fail: "신청을 저장하지 못했어요. 잠시 후 다시 시도해 주세요.",
  wl_email_ph: "이메일 주소",
  wl_payer_q: "주로 누가 비용을 낼 것 같나요? (선택)",
  wl_payer_student: "학생 본인", wl_payer_parent: "학부모", wl_payer_other: "그 외",
  wl_price_q: "출시되면 어느 정도 가격이 적당할까요? (아직 확정된 가격은 아니에요)",
  wl_price_none: "안 산다", wl_price_skip: "건너뛰기",
  wl_target_q: "목표 대학·전공 (선택)",
  wl_cta: "출시 알림 신청하기",
  wl_done: "신청이 접수됐어요. 출시되면 이메일로 알려드릴게요.",
  wl_email_err: "이메일 주소를 확인해 주세요.",
  method_title: "검증 방법과 운영자 소개",
  method_sub: "TransferCheck이 어떤 정보를 어떻게 확인하고, 무엇을 하지 못하는지 공개합니다.",
  m1_t: "검증 완료 배지의 기준",
  m1_b: "공식 대학 페이지나 ASSIST 같은 공식 출처와 직접 대조한 전공 요건에만 검증 완료 배지를 붙이고, 출처 링크와 검증 날짜를 함께 보여드려요. 아직 대조하지 않은 전공은 공식 확인 필요로 표시하며, 없는 요건을 지어내거나 템플릿 값으로 채우지 않습니다.",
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
  pass_kicker: "Paid features in preparation", pass_price: "Pricing is not final yet. Join the launch list and we will email you at launch.",
  pass_cta: "Join the launch list",
  free_limit_body: "You've already checked 3 targets. Paid features in preparation will let you manage more targets. Join the launch list below.",
  pricing_title: "The check is free.<br>Paid features are in preparation.",
  pricing_sub: "Only the free check is available now and no payment is processed. Join the launch list below. Prices are not final yet.",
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
  pf_unverified_body: "The list below is for reference only. You can proceed anyway, switch to a verified related major, or get notified when verification is done.",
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
  wl_body: "We'll email you when new features are ready. Your email is used only for this launch notice, and we collect no other personal information. No reservation or priority is offered.",
  wl_fail: "We could not save your signup. Please try again shortly.",
  wl_email_ph: "Email address",
  wl_payer_q: "Who would most likely pay? (optional)",
  wl_payer_student: "The student", wl_payer_parent: "A parent", wl_payer_other: "Someone else",
  wl_price_q: "If it launches, what price would feel right? (not a final price yet)",
  wl_price_none: "Would not buy", wl_price_skip: "Skip",
  wl_target_q: "Target university/major (optional)",
  wl_cta: "Join the launch list",
  wl_done: "You are on the list. We will email you at launch.",
  wl_email_err: "Please check your email address.",
  method_title: "How we verify & who runs this",
  method_sub: "How TransferCheck checks information, and what it cannot do.",
  m1_t: "What the Verified badge means",
  m1_b: "Only major requirements checked directly against official university pages or official sources such as ASSIST get the Verified badge, with a source link and verification date. Majors not yet checked are marked as needing an official check; we show only what we checked and never fill them with template values.",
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
  pass_kicker: "准备中的付费功能", pass_price: "价格尚未确定。上线时会发邮件通知。",
  pass_cta: "申请上线通知",
  free_limit_body: "你已经诊断了 3 个目标。付费功能上线后可管理更多目标。现在可在下方申请上线通知。",
  pricing_title: "诊断免费。<br>付费功能正在准备中。",
  pricing_sub: "目前只能使用免费诊断，不会进行任何付款。请在下方申请上线通知。价格尚未确定。",
  plan_season: "申请季方案（准备中）", season_badge: "准备中",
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
  pf_unverified_body: "下方清单仅供参考。你可以继续、改选已核实的相关专业，或在核实完成后收到通知。",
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
  wl_body: "新功能准备好时会发邮件通知。邮箱仅用于上线通知，不收集其他个人信息。不提供预订或优先权。",
  wl_fail: "未能保存申请，请稍后再试。",
  wl_email_ph: "邮箱地址",
  wl_payer_q: "主要由谁付费？（可选）",
  wl_payer_student: "学生本人", wl_payer_parent: "家长", wl_payer_other: "其他",
  wl_price_q: "如果上线，什么价格比较合适？（还不是最终价格）",
  wl_price_none: "不会买", wl_price_skip: "跳过",
  wl_target_q: "目标大学·专业（可选）",
  wl_cta: "申请上线通知",
  wl_done: "申请已收到，上线时会发邮件通知您。",
  wl_email_err: "请检查邮箱地址。",
  method_title: "核实方法与运营者介绍",
  method_sub: "公开 TransferCheck 如何核实信息，以及做不到什么。",
  m1_t: "“已核实”徽章的标准",
  m1_b: "只有与官方大学页面或 ASSIST 等官方来源直接核对过的专业要求才带“已核实”徽章，并附来源链接与核实日期。尚未核对的专业标为“需官方确认”；只展示已核实的内容，也不会用模板值填充。",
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

/* ---------- 2026-12-27 profile-first / portfolio ---------- */
Object.assign(I18N.ko, {
  home_h1: "학교를 정하지 않았어도,<br><em>맞는 학교</em>부터 찾아드려요.",
  home_lead: "지금 상태만 알려주면 검증이 끝난 학교를 지금 준비 상태 기준으로 나눠 근거와 함께 보여줘요. 지금 검증 범위에서는 대부분 상향·적정으로 나오고, 안정은 GPA가 공식 합격자 범위보다 높을 때만 표시돼요.",
  pf_home_cta: "내 프로필로 학교 추천받기",
  pf_home_sub: "학교를 정하지 않았어도 돼요. 지금 상태만 알려주면 맞는 학교부터 보여드려요.",
  pf_home_school_link: "목표 학교가 이미 있어요",
  pf_home_school_desc: "학교와 전공을 골라 빠진 필수 과목부터 확인해요",
  pf_title: "지금 상태를 알려주세요",
  pf_sub: "현재 학교·희망 전공·GPA만 필수예요. 나머지는 선택이라 비워도 됩니다. 이 정보로 검증이 끝난 전공이 있는 학교를 비교해 추천해요.",
  pf_from_q: "지금 어디서 공부하고 있나요?",
  pf_major_q: "희망 전공 계열",
  cat_cs: "컴퓨터과학", cat_data: "데이터·통계", cat_eng: "공학", cat_math: "수학·물리",
  cat_biz: "경영·경제", cat_bio: "생물·화학", cat_psych: "심리", cat_hum: "인문·사회",
  pf_region_q: "희망 지역 (선택)",
  region_any: "상관없음", region_west: "서부", region_midwest: "중부", region_south: "남부", region_east: "동부",
  pf_budget_q: "연간 예산 범위 (선택)",
  budget_lt30: "3만 달러 이하", budget_30_50: "3만~5만 달러", budget_50plus: "5만 달러 이상", budget_unknown: "아직 모르겠음",
  pf_visa_q: "비자 상황 (선택, 모르면 비워두세요)",
  visa_f1: "F-1 학생비자", visa_other: "다른 비자·영주권 등", visa_none: "해당 없음",
  pf_grad_q: "편입 후 졸업 목표 (선택)",
  grad_2: "2년 안에", grad_3: "3년 정도", grad_flex: "유연하게",
  pf_cta: "맞는 학교 추천받기",
  pf_err_major: "희망 전공 계열을 골라주세요.",
  pf_back_profile: "프로필 수정하기",
  pf_title2: "내 프로필에 맞는 학교",
  pf_sub2: "공식 출처와 대조가 끝난 전공이 있는 학교만 근거를 보여줘요. 그룹은 합격 가능성이 아니라 지금 준비 상태 기준이에요. 합격자 GPA 범위는 학교 전체 합격자의 중간 50% 구간이에요. 하한 아래에도 합격자가 있어요.",
  pf_group_reach: "상향", pf_group_match: "적정", pf_group_stable: "안정", pf_group_unknown: "위치 확정 어려움",
  pf_group_reach_desc: "지금 GPA가 공식 합격자 범위보다 낮아요. 성적과 과목을 끌어올리면 달라질 수 있어요.",
  pf_group_match_desc: "지금 GPA가 공식 기준 근처 또는 그 위에 있어요. 필수 과목을 채우는 게 다음 단계예요.",
  pf_group_stable_desc: "지금 GPA가 공식 합격자 범위 위쪽이에요. 그래도 필수 과목 확인이 먼저예요.",
  pf_group_unknown_desc: "공식 범위가 없거나 GPA 구간이 경계에 걸쳐 있어 위치를 단정하지 않아요.",
  pf_all_reach_warn: "지금은 판단 가능한 추천 학교가 전부 상향이에요. 안정적으로 지원할 학교를 더 찾으려면 검증 범위가 넓어져야 하고, 그전까지는 성적을 올리는 게 가장 현실적인 방법이에요.",
  pf_no_stable: "안정 그룹에 들어간 학교가 아직 없어요. GPA를 올리면 그룹이 달라질 수 있어요.",
  pf_count_advice: "지원 조합은 보통 상향·적정·안정을 섞어 6~9곳 정도가 무난해요. 아래는 검증이 끝난 범위 안의 추천이라, 범위 밖 학교는 따로 확인이 필요해요.",
  pf_budget_note: "예산 범위 안에 드는지는 학교 공식 비용 페이지에서 확인해야 해요. 검증되지 않은 학비 숫자는 보여주지 않아요.",
  pf_region_note: "같은 그룹 안에서는 희망 지역 학교를 앞에 뒀어요. 지역 밖 학교도 숨기지 않았어요.",
  pf_card_req: "필수 과목 {n}개",
  pf_card_gpa_range: "내 GPA {mine} · 합격자 중간 50% {range}",
  pf_card_gpa_min: "합격자 범위 미공개 · 최소 기준 {min}과 비교",
  pf_card_gpa_none: "합격자 GPA 범위와 최소 기준이 모두 확인되지 않아 위치를 표시하지 않아요.",
  pf_card_gpa_residency: "합격자 범위 미공개 · 최소 기준은 거주 여부에 따라 달라요. 프로필에서 거주 여부를 고르면 비교해요.",
  pf_reason_in: "GPA가 합격자 범위 안에 있어요.",
  pf_reason_above: "GPA가 합격자 범위보다 위에 있어요.",
  pf_reason_below: "GPA가 합격자 범위보다 아래예요.",
  pf_reason_min_ok: "GPA가 최소 기준을 넘어요.",
  pf_reason_min_below: "GPA가 최소 기준에 못 미쳐요.",
  pf_reason_unknown: "공식 범위가 없어 GPA 위치를 단정하지 않아요.",
  pf_risk_courses: "필수 과목 이수 여부를 아직 확인하지 않았어요.",
  pf_risk_missing: "미이수 필수 과목이 {n}개 있어요.",
  pf_risk_essay: "에세이·활동을 보는 학교라 그 준비 상태도 확인이 필요해요.",
  pf_risk_selective: "전공 선발이 따로 있는 학교라 과목 성적이 특히 중요해요.",
  pf_grade_now: "지금 준비 등급 {grade}",
  pf_grade_after: "과목까지 확인하면 등급을 확정해요.",
  pf_check_courses: "과목 확인하고 등급 보기",
  pf_verified_on: "검증일 {date}",
  pf_unverified_schools_title: "아직 공식 확인이 필요한 학교",
  pf_unverified_desc: "희망 전공과 이름이 맞는 전공이 있지만 공식 출처 대조가 끝나지 않아 등급을 내지 않아요.",
  pf_unverified_none: "지금 희망 전공으로는 따로 보여줄 미검증 학교가 없어요.",
  pf_whatif_title: "GPA가 오르면 어떻게 달라질까요?",
  pf_whatif_now: "지금 GPA", pf_whatif_p1: "+0.1 가정", pf_whatif_p2: "+0.2 가정",
  pf_whatif_note: "가정 계산이에요. 실제 등급은 과목 이수까지 확인해야 확정돼요.",
  pf_next_title: "다음 순서",
  pf_next_1: "관심 학교에서 과목을 확인해 등급을 확정하세요.",
  pf_next_2: "결과 화면에서 활동·에세이 준비 상태를 사실만 입력해 반영하세요.",
  pf_next_3: "지원 마감은 학교 공식 페이지에서 최종 확인하세요.",
  pf_reason_span: "GPA 구간이 합격자 범위에 걸쳐 있어요. 정확한 숫자를 넣으면 그룹이 확정돼요.",
  pf_card_gpa_range_span: "내 GPA 구간 {mine} · 합격자 중간 50% {range}",
  pf_card_gpa_assumed: "가정 GPA {mine} · 합격자 중간 50% {range}",
  pf_grade_partial: "과목 {answered}/{total} 확인됨 · 전부 확인하면 등급을 확정해요.",
  pf_missing_title: "희망 전공 검증이 아직 없는 학교",
  pf_missing_desc: "아래 학교는 희망 전공 계열의 검증이 끝나지 않아 추천 카드에 넣지 않았어요. 학교 자체가 나쁘다는 뜻이 아니에요.",
  pf_unverified_some: "전체 {total}곳 중 {n}곳만 보여줘요. 순서는 추천 순위가 아니에요.",
  pf_count_advice_few: "검증 범위 안에서는 {n}곳만 추천할 수 있어요. 지원 조합 6~9곳을 채우려면 검증 범위 밖 학교도 공식 확인이 필요해요.",
  pf_residency_q: "캘리포니아 거주자인가요? (선택)",
  pf_res_in: "예, 캘리포니아 거주", pf_res_out: "아니요, 타주 거주",
  pf_term_q: "편입 희망 학기 (선택)",
  pf_card_gpa_assumed_range: "가정 GPA 구간 {mine} +{delta} · 합격자 중간 50% {range}",
  pf_grade_need_exact: "과목은 전부 확인했어요. 정확한 GPA를 넣으면 등급이 확정돼요.",
  pf_grade_need_more: "과목은 전부 확인했어요. 거주 여부 등 남은 항목을 채우면 등급이 확정돼요.",
  pf_reason_span_min: "GPA 구간이 최소 기준에 걸쳐 있어요. 정확한 숫자를 넣으면 확정돼요.",
  pf_group_reach_desc_range: "GPA 구간의 아래쪽 기준으로 상향에 뒀어요. 정확한 숫자를 넣으면 그룹이 확정돼요.",
  pf_group_match_desc_range: "GPA 구간 기준으로는 적정 근처예요. 정확한 숫자를 넣으면 그룹이 확정돼요.",
  pf_group_stable_desc_range: "GPA 구간 전체가 합격자 범위 위에 있어요. 그래도 필수 과목 확인이 먼저예요.",
  pf_grade_after_range: "과목과 정확한 GPA를 확인하면 등급을 확정해요.",
  pf_grade_partial_range: "과목 {answered}/{total} 확인됨 · 전부 확인하고 정확한 GPA를 넣으면 등급을 확정해요.",
  pf_next_1_range: "관심 학교에서 과목을 확인하고 정확한 GPA를 넣으면 등급이 확정돼요.",
  pf_all_reach_warn_range: "GPA 구간 아래쪽 기준으로는 판단 가능한 학교가 전부 상향이에요. 정확한 GPA를 넣으면 그룹이 달라질 수 있어요.",
  pf_whatif_note_range: "가정 계산이에요. 실제 등급은 과목 이수와 정확한 GPA까지 확인해야 확정돼요.",
  pf_optional_more: "선택 항목 더 입력하기 (안 해도 추천받을 수 있어요)",
  pf_scope_line: "지금은 검증이 끝난 {schools}개교 {majors}개 전공 기준이에요. 그 밖의 학교는 등급 없이 표시돼요.",
  pf_summary: "적정 {match} · 상향 {reach} · 안정 {stable} · 최소 기준 통과 {minpass} · 위치 확정 어려움 {unknown}",
  pf_no_stable_reason: "검증이 끝난 {schools}개교는 모두 선발 경쟁이 있는 학교라 안정 그룹이 비기 쉬워요. 안정은 GPA가 공식 합격자 범위보다 높을 때만 표시되고, 안정 후보는 검증 범위 밖에서 따로 찾아야 해요.",
  pf_group_minpass: "최소 기준 통과",
  pf_group_minpass_desc: "합격자 범위가 공개되지 않아 최소 기준만 확인했어요. 적정이라고 단정하지 않아요.",
  pf_group_minpass_desc_range: "합격자 범위가 공개되지 않아 최소 기준만 확인했어요. 적정이라고 단정하지 않아요.",
  pf_common_courses: "공통 과목 한 번에 확인하기",
  pf_common_courses_desc: "같은 과목으로 확인되는 경우 다른 학교 카드에도 반영될 수 있어요. 학교마다 과목 이름과 수준이 달라 다시 확인이 필요할 수 있어요.",
  pf_unverified_order: "희망 지역과 전공 이름이 가까운 순으로 보여줘요. 추천 순위가 아니에요.",
  pf_ccc_note: "캘리포니아 CC 출신은 UC 편입에서 우선 고려 대상이에요. 다만 전공 필수 과목 이수가 먼저예요.",
  pf_kr_note: "한국 대학 학점 인정은 받는 학교가 과목별로 심사해요. 이 추천은 GPA 위치만 본 것이에요.",
  pf_credits_note: "UC는 편입 시 60학점(junior) 기준이 있어요. 지금 입력은 {n}학점이에요.",
  pf_copy_summary: "결과 요약 복사하기",
  rm_reverse_title: "마감 역산 계획",
  pf_grade_now_assumed: "가정 GPA 기준 등급 {grade} (지금 등급이 아니에요)",
  rm_gpa_range_note: "GPA 구간 입력이라 필요 평균은 구간 위치에 따라 달라요. 정확한 GPA를 넣으면 확정돼요.",
  rm_credits_assumed: "이수 학점을 입력하지 않아 60학점으로 가정했어요.",
  rm_deadline_passed: "이 목표 학기의 지원 마감은 이미 지났을 수 있어요. 다음 지원 사이클을 확인하세요.",
  pf_copy_fail: "복사에 실패했어요. 화면을 캡처해서 보내주세요.",
  pf_assumed_suffix: " (가정 GPA 기준)",
  rm_deadline: "지원 마감 (공식 통계 기준): {deadline} · 공식 페이지에서 최종 확인하세요.",
  rm_deadline_unknown: "지원 마감은 학교 공식 페이지에서 확인하세요. 확인되지 않은 날짜는 보여주지 않아요.",
  rm_terms_left: "목표 학기까지 남은 학기 약 {terms}개 · 과목 배치에 필요한 학기 {need}개",
  rm_feasible_ok: "지금 순서대로 들으면 목표 학기 전에 필수 과목을 마칠 수 있어요.",
  rm_feasible_tight: "일정이 빠듯해요. 선수 관계가 있는 과목부터 바로 시작해야 해요.",
  rm_feasible_no: "지금 속도면 목표 학기 전에 필수 과목을 다 듣기 어려워요. 목표 학기를 늦추거나 여름 학기를 쓰는 방안을 검토하세요.",
  rm_gpa_target: "GPA 목표: 합격자 범위 하한 {target} 기준, 앞으로 30학점에서 평균 {need} 이상이면 도달해요.",
  rm_gpa_target_gate: "GPA 목표: 최소 기준 {target} 기준, 앞으로 30학점에서 평균 {need} 이상이면 도달해요.",
  rm_gpa_impossible: "GPA 목표 {target}은 앞으로 30학점을 전부 A로 받아도 닿기 어려워요. 과목 완성도와 다른 학교 조합으로 보완하세요.",
  rm_gpa_maintain: "GPA는 목표 기준 {target}을 이미 넘어요. 남은 학기 성적을 유지하는 게 과제예요.",
  rm_essay_now: "에세이: 지금 주제를 정하고 초안을 시작할 때예요.",
  rm_essay_soon: "에세이: 다음 학기까지 초안을 완성하는 일정으로 잡으세요.",
  rm_essay_late: "에세이: 마감 직전 단계예요. 초안 완성과 다듬기에 집중하세요.",
  rm_rec_ask: "추천서: 마감 한 학기 전에 부탁할 선생님을 정하고 미리 알려드리세요.",
  rm_rec_none: "추천서: 이 학교는 추천서를 받지 않거나 비중이 낮아요. 공식 요건을 확인하세요.",
  rm_term_label: "{n}학기째",
  wi_gpa_title: "GPA가 오르면 등급이 어떻게 바뀔까요?",
  wi_gpa_result: "GPA {delta} 가정 시 등급 {before} → {after} (가정 계산이에요)",
  wi_btn: "가상 시나리오 확인", wi_btn_sub: "GPA·과목·활동·에세이를 바꾸면 등급과 근거가 어떻게 달라지는지 미리 봐요. 실제 입력은 바뀌지 않아요.",
  wi_title: "가상 시나리오", wi_sub: "바꾸고 싶은 항목을 눌러보세요. 등급과 요소별 판단이 바로 다시 계산돼요.",
  wi_now: "지금", wi_after: "가정하면", wi_reset: "가정 초기화", wi_back: "결과로 돌아가기",
  wi_gpa_q: "GPA가 오르면", wi_courses_q: "빠진 필수 과목을 들으면", wi_courses_sub: "지원 전까지 이수 완료를 가정해요.",
  wi_upper_q: "상위 과목을 더 들으면", wi_upper_official_sub: "공식 권장·심화 과목이에요. 이수 완료를 가정해요.",
  wi_upper_suggested_sub: "공식 권장 목록이 없어, 이 전공에서 일반적으로 유리한 과목으로 봐요. 공식 요건은 아니에요.",
  wi_ec_q: "활동(EC)을 강화하면", wi_ec_assume: "장기 활동 + 리더·성과 + 전공 관련 가정",
  wi_ec_assume_desc: "한 활동을 1년 이상 이어가고, 역할이나 성과가 있고, 전공과 연결된 상태를 가정해요.",
  wi_essay_q: "에세이를 완성하면", wi_essay_assume: "주제 확정 + 초안 + 피드백 반영 가정",
  wi_essay_assume_desc: "주제가 정해지고 초안을 써서 피드백까지 반영한 상태를 가정해요.",
  wi_already_strong: "이미 강함이에요.",
  wi_elements_title: "요소별 판단 변화", wi_disclaimer: "가정 계산이에요. 실제 등급은 실제 입력 기준으로만 확정돼요.",
  wi_same_grade: "등급 문자는 같아도, 준비도 위치와 요소 판단이 달라졌어요.",
  pos_top: "상단", pos_upper: "중상", pos_mid: "중간", pos_lower: "중하", pos_bottom: "하단",
  grade_position: "요소별 준비도는 {pos}이에요. 등급은 요건 상한을 적용한 결과예요.",
  comp_weight_high: "이 진단에서의 반영 비중 높음", comp_weight_mid: "이 진단에서의 반영 비중 보통", comp_weight_low: "이 진단에서의 반영 비중 낮음", comp_weight_none: "이 진단에서는 거의 반영하지 않아요",
  comp_upper_suggested: "공식 권장 목록이 없어, 이 전공에서 일반적으로 유리한 상위 과목으로 판단해요. 공식 요건은 아니에요.",
  comp_ec_strong_next: "활동 깊이가 강해요. 성과와 전공 연결을 에세이에서 구체적으로 보여주세요.",
  comp_essay_strong_next: "에세이 준비가 강해요. 학교별 질문에 맞게 다듬는 단계예요.",
  chip_suggested: "경쟁력 과목", m1_suggested_desc: "이 전공은 공식 권장 목록이 없어요. 아래는 일반적으로 유리한 상위 과목이에요. 공식 요건은 아니지만 경쟁력 판단에 반영돼요.",
  p2_ec_outcome_q: "활동 성과나 결과물이 있나요?", ec_outcome_none: "아직 없음", ec_outcome_participated: "참여·완료", ec_outcome_award: "수상·선발·결과물 있음",
  reason_ec_strong: "활동 기간과 역할이 강해요. 전공과의 연결이 분명하면 더 유리해요.",
  reason_essay_strong: "에세이 주제와 초안 준비가 강해요.",
  reason_upper_suggested_done: "공식 요건은 아니지만, 전공 상위 과목을 갖춰 경쟁력이 올라가요.",
  reason_upper_suggested_gap: "공식 요건은 아니지만, 전공 상위 과목이 비어 있어 합격자 대비 약점이 될 수 있어요.",
  reason_plus_offset: "활동·에세이 강점이 다른 약점을 일부 보완해요.",
  wi_realism: "지금 {credits}학점을 들은 상태에서는 앞으로 30학점을 전부 A로 받아도 GPA는 약 +{max}까지 오를 수 있어요.",
  rd_title: "재진단 기록",
  rd_change: "이전 등급 {prev} ({date}) → 지금 {now}",
  rd_same: "이전 진단과 등급이 같아요 ({grade}, {date}). 성적을 업데이트하면 변화가 여기에 표시돼요.",
  rd_first: "이번 등급이 기록됐어요. 다음 학기 성적 업데이트 후 다시 진단하면 등급 변화가 표시돼요.",
  pf_copied: "요약을 복사했어요. 학부모님께 그대로 보내도 됩니다.",
  how1_t: "내 프로필 입력", how1_d: "지금 학교, GPA, 희망 전공만 알려주세요. 학교를 정하지 않았어도 돼요.",
  how2_t: "학교 추천과 비교", how2_d: "검증이 끝난 전공이 있는 학교를 지금 준비 상태 기준으로 나눠 근거와 함께 보여줘요. 안정은 GPA가 공식 합격자 범위보다 높을 때만 표시돼요.",
  how3_t: "과목 확인과 등급", how3_d: "관심 학교의 필수 과목을 확인하면 빠진 과목과 준비 등급이 확정돼요."
});
Object.assign(I18N.en, {
  home_h1: "No target school yet?<br>Start with <em>schools that fit you</em>.",
  home_lead: "Tell us where you are now and we'll group verified schools by your current readiness, with the evidence shown. Within today's verified coverage most results land in reach or match; safety appears only when your GPA is above the published admitted range.",
  pf_home_cta: "Get schools matched to my profile",
  pf_home_sub: "You don't need a target school yet. Tell us where you are now and we'll show schools that fit.",
  pf_home_school_link: "I already have a target school",
  pf_home_school_desc: "Pick a school and major to check missing required courses first",
  pf_title: "Tell us where you are now",
  pf_sub: "Only your current school, major area, and GPA are required. The rest is optional. We compare schools with verified majors against your profile.",
  pf_from_q: "Where are you studying now?",
  pf_major_q: "Intended major area",
  cat_cs: "Computer Science", cat_data: "Data & Statistics", cat_eng: "Engineering", cat_math: "Math & Physics",
  cat_biz: "Business & Economics", cat_bio: "Biology & Chemistry", cat_psych: "Psychology", cat_hum: "Humanities & Social Sciences",
  pf_region_q: "Preferred region (optional)",
  region_any: "No preference", region_west: "West", region_midwest: "Midwest", region_south: "South", region_east: "East",
  pf_budget_q: "Yearly budget range (optional)",
  budget_lt30: "Under $30k", budget_30_50: "$30k–$50k", budget_50plus: "Over $50k", budget_unknown: "Not sure yet",
  pf_visa_q: "Visa situation (optional)",
  visa_f1: "F-1 student visa", visa_other: "Other visa / permanent resident", visa_none: "Not applicable",
  pf_grad_q: "Graduation goal after transfer (optional)",
  grad_2: "Within 2 years", grad_3: "About 3 years", grad_flex: "Flexible",
  pf_cta: "Show matching schools",
  pf_err_major: "Please pick a major area.",
  pf_back_profile: "Edit my profile",
  pf_title2: "Schools that fit your profile",
  pf_sub2: "Only schools with majors checked against official sources show evidence. Groups reflect your current readiness, not your chance of admission. Admitted GPA ranges are the middle 50% of admitted students school-wide; some admits fall below the floor.",
  pf_group_reach: "Reach", pf_group_match: "Match", pf_group_stable: "Safety", pf_group_unknown: "Position unclear",
  pf_group_reach_desc: "Your GPA is below the published admitted range. Raising grades and finishing courses can change this.",
  pf_group_match_desc: "Your GPA is near or above the published benchmark. Finishing required courses is the next step.",
  pf_group_stable_desc: "Your GPA is above the published admitted range. Required courses still come first.",
  pf_group_unknown_desc: "No published range, or your GPA range straddles a boundary, so we don't place you.",
  pf_all_reach_warn: "Every school we can judge is a reach right now. Finding safer options needs wider verified coverage; until then, raising your GPA is the realistic lever.",
  pf_no_stable: "No school is in the safety group yet. A higher GPA can change the grouping.",
  pf_count_advice: "A portfolio usually mixes reach, match, and safety schools — about 6–9 applications is sensible. These picks cover verified majors only; schools outside that scope need separate checking.",
  pf_budget_note: "Whether a school fits your budget must be checked on its official cost page. We don't show unverified tuition figures.",
  pf_region_note: "Within each group, schools in your preferred region come first. Others are not hidden.",
  pf_card_req: "{n} required courses",
  pf_card_gpa_range: "Your GPA {mine} · admitted middle 50% {range}",
  pf_card_gpa_min: "Admitted range not published · compared with the {min} minimum",
  pf_card_gpa_none: "No published admitted range or confirmed minimum, so we don't show a position.",
  pf_card_gpa_residency: "Admitted range not published · the minimum depends on residency. Pick your residency in the profile to compare.",
  pf_reason_in: "Your GPA is inside the admitted range.",
  pf_reason_above: "Your GPA is above the admitted range.",
  pf_reason_below: "Your GPA is below the admitted range.",
  pf_reason_min_ok: "Your GPA clears the minimum.",
  pf_reason_min_below: "Your GPA is below the minimum.",
  pf_reason_unknown: "No official range, so we don't place your GPA.",
  pf_risk_courses: "Required-course completion is not checked yet.",
  pf_risk_missing: "{n} required courses are still missing.",
  pf_risk_essay: "This school reads essays and activities, so that readiness matters too.",
  pf_risk_selective: "The major selects separately, so course grades matter especially here.",
  pf_grade_now: "Current readiness grade {grade}",
  pf_grade_after: "Check your courses to confirm a grade.",
  pf_check_courses: "Check courses and see my grade",
  pf_verified_on: "Verified {date}",
  pf_unverified_schools_title: "Schools still needing an official check",
  pf_unverified_desc: "These have a major with a matching name, but it has not been checked against official sources, so no grade is given.",
  pf_unverified_none: "No additional unverified schools to show for this major area.",
  pf_whatif_title: "What if your GPA rises?",
  pf_whatif_now: "Current GPA", pf_whatif_p1: "Assume +0.1", pf_whatif_p2: "Assume +0.2",
  pf_whatif_note: "A hypothetical. Your actual grade needs course completion checked too.",
  pf_next_title: "Next steps",
  pf_next_1: "Check courses at a school you like to confirm your grade.",
  pf_next_2: "On the result screen, enter activity and essay readiness as simple facts.",
  pf_next_3: "Confirm application deadlines on each school's official page.",
  pf_reason_span: "Your GPA range straddles the admitted range. An exact GPA would settle the group.",
  pf_card_gpa_range_span: "Your GPA range {mine} · admitted middle 50% {range}",
  pf_card_gpa_assumed: "Assumed GPA {mine} · admitted middle 50% {range}",
  pf_grade_partial: "{answered}/{total} courses checked · check them all to confirm a grade.",
  pf_missing_title: "Schools without a verified major in this area yet",
  pf_missing_desc: "These schools have no verified major in your area yet, so they are not in the recommendation cards. That says nothing about the school itself.",
  pf_unverified_some: "Showing {n} of {total} schools. The order is not a ranking.",
  pf_count_advice_few: "Only {n} schools can be recommended within verified coverage. A 6–9 school portfolio needs official checks beyond that scope too.",
  pf_residency_q: "Are you a California resident? (optional)",
  pf_res_in: "Yes, California resident", pf_res_out: "No, another state",
  pf_term_q: "Target transfer term (optional)",
  pf_card_gpa_assumed_range: "Assumed GPA range {mine} +{delta} · admitted middle 50% {range}",
  pf_grade_need_exact: "All courses checked. Enter an exact GPA to confirm your grade.",
  pf_grade_need_more: "All courses checked. Fill in the remaining items, such as residency, to confirm your grade.",
  pf_reason_span_min: "Your GPA range straddles the minimum. An exact GPA would settle it.",
  pf_group_reach_desc_range: "Placed as a reach by the low end of your GPA range. An exact GPA would settle the group.",
  pf_group_match_desc_range: "Near match by your GPA range. An exact GPA would settle the group.",
  pf_group_stable_desc_range: "Your whole GPA range sits above the admitted range. Required courses still come first.",
  pf_grade_after_range: "Check your courses and enter an exact GPA to confirm a grade.",
  pf_grade_partial_range: "{answered}/{total} courses checked · check them all and enter an exact GPA to confirm a grade.",
  pf_next_1_range: "Check courses at a school you like and enter an exact GPA to confirm your grade.",
  pf_all_reach_warn_range: "By the low end of your GPA range, every school we can judge is a reach. An exact GPA could change the grouping.",
  pf_whatif_note_range: "A hypothetical. Your actual grade needs course completion and an exact GPA checked too.",
  pf_optional_more: "Add optional details (you can get matches without them)",
  pf_scope_line: "Based on {majors} verified majors at {schools} schools for now. Other schools are shown without grades.",
  pf_summary: "Match {match} · Reach {reach} · Safety {stable} · Minimum cleared {minpass} · Position unclear {unknown}",
  pf_no_stable_reason: "All {schools} verified schools are selective, so the safety group is often empty. Safety appears only when your GPA is above the published admitted range, and safer options sit outside verified coverage for now.",
  pf_group_minpass: "Minimum cleared",
  pf_group_minpass_desc: "No published admitted range, so only the minimum is confirmed. We don't call this a match.",
  pf_group_minpass_desc_range: "No published admitted range, so only the minimum is confirmed. We don't call this a match.",
  pf_common_courses: "Check shared courses once",
  pf_common_courses_desc: "Courses confirmed as the same may carry over to other cards. Names and levels differ by school, so some courses need checking again.",
  pf_unverified_order: "Ordered by preferred region and how closely the major name matches. This is not a ranking.",
  pf_ccc_note: "California community college students get priority consideration for UC transfer. Major prerequisites still come first.",
  pf_kr_note: "Credit from Korean universities is reviewed course by course by the receiving school. This match only looks at GPA position.",
  pf_credits_note: "UC transfer expects 60 semester units (junior standing). You entered {n} credits.",
  pf_copy_summary: "Copy result summary",
  rm_reverse_title: "Plan backwards from the deadline",
  pf_grade_now_assumed: "Grade at assumed GPA: {grade} (not your current grade)",
  rm_gpa_range_note: "With a GPA range, the needed average depends on where in the range you are. An exact GPA settles it.",
  rm_credits_assumed: "Credits not entered, so 60 credits are assumed.",
  rm_deadline_passed: "The application deadline for this target term may already have passed. Check the next application cycle.",
  pf_copy_fail: "Copy failed. Please send a screenshot instead.",
  pf_assumed_suffix: " (at assumed GPA)",
  rm_deadline: "Application deadline (official statistics): {deadline} · Confirm on the official page.",
  rm_deadline_unknown: "Confirm the application deadline on the school's official page. We don't show unconfirmed dates.",
  rm_terms_left: "About {terms} terms until your target term · course layout needs {need} terms",
  rm_feasible_ok: "In this order, required courses can finish before your target term.",
  rm_feasible_tight: "The schedule is tight. Start sequenced courses right away.",
  rm_feasible_no: "At this pace, required courses likely won't finish before your target term. Consider a later term or a summer term.",
  rm_gpa_target: "GPA target: to reach the admitted-range floor {target}, average {need} or higher over your next 30 credits.",
  rm_gpa_target_gate: "GPA target: to reach the minimum {target}, average {need} or higher over your next 30 credits.",
  rm_gpa_impossible: "A GPA of {target} is out of reach even with straight A's over the next 30 credits. Compensate with course completion and school mix.",
  rm_gpa_maintain: "Your GPA already clears the {target} benchmark. Keeping it there is the job now.",
  rm_essay_now: "Essay: pick a topic and start drafting now.",
  rm_essay_soon: "Essay: plan to finish a draft by next term.",
  rm_essay_late: "Essay: you are near the deadline stage. Focus on finishing and polishing.",
  rm_rec_ask: "Recommendations: choose who to ask one term before the deadline and give them notice.",
  rm_rec_none: "Recommendations: this school does not take them or weights them lightly. Check official requirements.",
  rm_term_label: "Term {n}",
  wi_gpa_title: "What if your GPA rises?",
  wi_gpa_result: "Assuming GPA {delta}: grade {before} → {after} (hypothetical)",
  wi_btn: "Check a what-if scenario", wi_btn_sub: "See how the grade and its reasons change if your GPA, courses, activities, or essays change. Your actual answers do not change.",
  wi_title: "What-if scenario", wi_sub: "Tap what you would change. The grade and each element are recalculated right away.",
  wi_now: "Now", wi_after: "With changes", wi_reset: "Reset scenario", wi_back: "Back to result",
  wi_gpa_q: "If your GPA rises", wi_courses_q: "If you take the missing required courses", wi_courses_sub: "Assumes completion before applying.",
  wi_upper_q: "If you add upper courses", wi_upper_official_sub: "Officially recommended courses. Assumes completion.",
  wi_upper_suggested_sub: "No official list, so these are courses that generally help in this major. Not an official requirement.",
  wi_ec_q: "If you strengthen activities (EC)", wi_ec_assume: "Assume long-term activity + role/outcome + major relevance",
  wi_ec_assume_desc: "Assumes one activity sustained over a year, with a role or outcome, connected to your major.",
  wi_essay_q: "If you finish your essays", wi_essay_assume: "Assume topic set + draft + feedback applied",
  wi_essay_assume_desc: "Assumes a settled topic, a written draft, and feedback applied.",
  wi_already_strong: "Already judged strong.",
  wi_elements_title: "How each element changes", wi_disclaimer: "A hypothetical. Your actual grade uses only your real answers.",
  wi_same_grade: "The letter is the same, but readiness position and element judgments moved.",
  pos_top: "upper part", pos_upper: "upper-middle", pos_mid: "middle", pos_lower: "lower-middle", pos_bottom: "lower part",
  grade_position: "Element readiness: {pos}. The grade applies requirement caps first.",
  comp_weight_high: "Weight in this check: high", comp_weight_mid: "Weight in this check: moderate", comp_weight_low: "Weight in this check: low", comp_weight_none: "Barely counted in this check",
  comp_upper_suggested: "No official recommended list, so this is judged on upper courses that generally help in this major. Not an official requirement.",
  comp_ec_strong_next: "Activity depth is strong. Show the outcome and major connection concretely in your essays.",
  comp_essay_strong_next: "Essay preparation is strong. Now tailor it to each school's prompts.",
  chip_suggested: "Competitiveness course", m1_suggested_desc: "This major has no official recommended list. These upper courses generally help. They are not official requirements, but they feed the competitiveness judgment.",
  p2_ec_outcome_q: "Any outcome or result from your activities?", ec_outcome_none: "Not yet", ec_outcome_participated: "Participated / completed", ec_outcome_award: "Award, selection, or tangible result",
  reason_ec_strong: "Activity duration and role are strong. A clear major connection helps further.",
  reason_essay_strong: "Essay topic and draft preparation are strong.",
  reason_upper_suggested_done: "Not an official requirement, but upper courses in the major lift competitiveness.",
  reason_upper_suggested_gap: "Not an official requirement, but missing upper courses can be a weakness against admitted students.",
  reason_plus_offset: "Strength in activities and essays partly offsets another weakness.",
  wi_realism: "With {credits} credits done, even straight A's over the next 30 credits raise your GPA by about +{max} at most.",
  rd_title: "Re-check history",
  rd_change: "Previous grade {prev} ({date}) → now {now}",
  rd_same: "Same grade as your previous check ({grade}, {date}). Update your grades and the change will show here.",
  rd_first: "This grade is recorded. Re-check after next term's grades and the change will show here.",
  pf_copied: "Summary copied. You can send it to your parents as is.",
  how1_t: "Enter your profile", how1_d: "Your current school, GPA, and major area. No target school needed.",
  how2_t: "Matched schools, compared", how2_d: "Verified schools grouped by your current readiness, with the evidence shown. Safety appears only when your GPA is above the published admitted range.",
  how3_t: "Courses and your grade", how3_d: "Check required courses at a school you like to confirm gaps and readiness."
});
Object.assign(I18N.zh, {
  home_h1: "还没定目标学校？<br>先看<em>适合你的学校</em>。",
  home_lead: "告诉我们你现在的情况，就能看到已核实学校按目前准备状态分组及依据。目前核实范围内大多是冲刺或适中；只有GPA高于官方公布的录取范围时才会显示稳妥。",
  pf_home_cta: "按我的情况推荐学校",
  pf_home_sub: "还没定目标学校也可以。告诉我们你现在的情况，就能看到适合的学校。",
  pf_home_school_link: "我已经有目标学校了",
  pf_home_school_desc: "选择学校和专业，先确认还缺哪些必修课",
  pf_title: "告诉我们你现在的情况",
  pf_sub: "只有现在的学校、希望专业和GPA是必填，其余可选。我们会用你的情况对比已核实专业的学校。",
  pf_from_q: "你现在在哪里读书？",
  pf_major_q: "希望的专业方向",
  cat_cs: "计算机科学", cat_data: "数据·统计", cat_eng: "工科", cat_math: "数学·物理",
  cat_biz: "商科·经济", cat_bio: "生物·化学", cat_psych: "心理学", cat_hum: "人文·社会",
  pf_region_q: "希望地区（可选）",
  region_any: "无所谓", region_west: "西部", region_midwest: "中部", region_south: "南部", region_east: "东部",
  pf_budget_q: "每年预算范围（可选）",
  budget_lt30: "3万美元以下", budget_30_50: "3万~5万美元", budget_50plus: "5万美元以上", budget_unknown: "还不确定",
  pf_visa_q: "签证情况（可选）",
  visa_f1: "F-1学生签证", visa_other: "其他签证·永久居民等", visa_none: "不适用",
  pf_grad_q: "转学后毕业目标（可选）",
  grad_2: "2年内", grad_3: "3年左右", grad_flex: "灵活",
  pf_cta: "查看适合我的学校",
  pf_err_major: "请选择专业方向。",
  pf_back_profile: "修改我的信息",
  pf_title2: "适合你情况的学校",
  pf_sub2: "只有专业已与官方来源核对的学校才会显示依据。分组表示目前的准备状态，不是录取可能性。录取GPA范围是学校整体录取者的中间50%区间，下限以下也有录取者。",
  pf_group_reach: "冲刺", pf_group_match: "适中", pf_group_stable: "稳妥", pf_group_unknown: "位置难以确定",
  pf_group_reach_desc: "你现在的GPA低于官方公布的录取范围。提高成绩、补齐课程后可能改变。",
  pf_group_match_desc: "你现在的GPA接近或高于官方基准。下一步是补齐必修课。",
  pf_group_stable_desc: "你现在的GPA高于官方公布的录取范围。但仍要先确认必修课。",
  pf_group_unknown_desc: "没有官方范围，或你的GPA区间跨在边界上，所以我们不断定位置。",
  pf_all_reach_warn: "目前能判断的推荐学校全是冲刺档。想找到更稳妥的选择需要更广的核实范围；在此之前，提高GPA是最现实的方法。",
  pf_no_stable: "还没有学校进入稳妥组。提高GPA后分组可能改变。",
  pf_count_advice: "申请组合通常建议冲刺、适中、稳妥搭配，大约6~9所。以上只涵盖已核实专业，范围外的学校需要另行确认。",
  pf_budget_note: "是否在预算内要到学校官方费用页面确认。我们不展示未核实的学费数字。",
  pf_region_note: "同一组内希望地区的学校排在前面，其他地区的也没有隐藏。",
  pf_card_req: "必修课{n}门",
  pf_card_gpa_range: "你的GPA {mine} · 录取者中间50% {range}",
  pf_card_gpa_min: "录取范围未公布 · 与最低标准{min}对比",
  pf_card_gpa_none: "录取GPA范围和最低标准都未确认，所以不显示位置。",
  pf_card_gpa_residency: "录取范围未公布 · 最低标准因居住身份而异。在上一页选择居住身份后可对比。",
  pf_reason_in: "你的GPA在录取范围内。",
  pf_reason_above: "你的GPA高于录取范围。",
  pf_reason_below: "你的GPA低于录取范围。",
  pf_reason_min_ok: "你的GPA超过最低标准。",
  pf_reason_min_below: "你的GPA未达到最低标准。",
  pf_reason_unknown: "没有官方范围，不断定你的GPA位置。",
  pf_risk_courses: "必修课完成情况还没有确认。",
  pf_risk_missing: "还有{n}门必修课未修。",
  pf_risk_essay: "这所学校会看文书和活动，那方面的准备也要确认。",
  pf_risk_selective: "这个专业单独选拔，课程成绩尤其重要。",
  pf_grade_now: "目前准备等级 {grade}",
  pf_grade_after: "确认课程后才能确定等级。",
  pf_check_courses: "确认课程并查看等级",
  pf_verified_on: "核实日期 {date}",
  pf_unverified_schools_title: "仍需官方确认的学校",
  pf_unverified_desc: "这些学校有名称相符的专业，但尚未与官方来源核对，所以不给等级。",
  pf_unverified_none: "这个专业方向暂时没有其他未核实学校可显示。",
  pf_whatif_title: "如果GPA提高会怎样？",
  pf_whatif_now: "现在GPA", pf_whatif_p1: "假设+0.1", pf_whatif_p2: "假设+0.2",
  pf_whatif_note: "这是假设计算。实际等级还要确认课程完成情况。",
  pf_next_title: "下一步",
  pf_next_1: "在感兴趣的学校确认课程，确定你的等级。",
  pf_next_2: "在结果页面只填活动和文书准备的事实情况。",
  pf_next_3: "申请截止日期请到学校官方页面最终确认。",
  pf_reason_span: "你的GPA区间跨在录取范围边界上。填准确数字后分组才能确定。",
  pf_card_gpa_range_span: "你的GPA区间 {mine} · 录取者中间50% {range}",
  pf_card_gpa_assumed: "假设GPA {mine} · 录取者中间50% {range}",
  pf_grade_partial: "已确认{answered}/{total}门课程 · 全部确认后才能确定等级。",
  pf_missing_title: "该方向尚无已核实专业的学校",
  pf_missing_desc: "以下学校在你希望的方向尚无已核实专业，所以没有放入推荐卡片。这不代表学校本身不好。",
  pf_unverified_some: "共{total}所，只显示{n}所。顺序不是排名。",
  pf_count_advice_few: "已核实范围内只能推荐{n}所。要凑齐6~9所申请组合，范围外的学校也需要官方确认。",
  pf_residency_q: "你是加州居民吗？（可选）",
  pf_res_in: "是，加州居民", pf_res_out: "不是，其他州",
  pf_term_q: "希望转学学期（可选）",
  pf_card_gpa_assumed_range: "假设GPA区间 {mine} +{delta} · 录取者中间50% {range}",
  pf_grade_need_exact: "课程已全部确认。填准确GPA后才能确定等级。",
  pf_grade_need_more: "课程已全部确认。补齐居住身份等剩余项后才能确定等级。",
  pf_reason_span_min: "你的GPA区间跨在最低标准边界上。填准确数字后才能确定。",
  pf_group_reach_desc_range: "按GPA区间下限放在冲刺组。填准确数字后分组才能确定。",
  pf_group_match_desc_range: "按GPA区间接近适中。填准确数字后分组才能确定。",
  pf_group_stable_desc_range: "你的整个GPA区间都在录取范围之上。但仍要先确认必修课。",
  pf_grade_after_range: "确认课程并填准确GPA后才能确定等级。",
  pf_grade_partial_range: "已确认{answered}/{total}门课程 · 全部确认并填准确GPA后才能确定等级。",
  pf_next_1_range: "在感兴趣的学校确认课程并填准确GPA，就能确定等级。",
  pf_all_reach_warn_range: "按GPA区间下限，能判断的学校全是冲刺档。填准确GPA后分组可能改变。",
  pf_whatif_note_range: "这是假设计算。实际等级还要确认课程完成情况和准确GPA。",
  pf_optional_more: "填写更多可选信息（不填也能获得推荐）",
  pf_scope_line: "目前以{schools}所学校{majors}个已核实专业为准。其他学校不显示等级。",
  pf_summary: "适中{match} · 冲刺{reach} · 稳妥{stable} · 达到最低标准{minpass} · 位置难以确定{unknown}",
  pf_no_stable_reason: "已核实的{schools}所学校都有选拔竞争，稳妥组常常是空的。只有GPA高于官方公布的录取范围时才会显示稳妥，更稳妥的选择目前在核实范围之外。",
  pf_group_minpass: "达到最低标准",
  pf_group_minpass_desc: "录取范围未公布，只确认了最低标准。我们不断定为适中。",
  pf_group_minpass_desc_range: "录取范围未公布，只确认了最低标准。我们不断定为适中。",
  pf_common_courses: "一次确认共同课程",
  pf_common_courses_desc: "确认是同一门课程时，可能会反映到其他卡片。各学校课程名称和程度不同，有些需要重新确认。",
  pf_unverified_order: "按希望地区和专业名称接近程度显示。这不是排名。",
  pf_ccc_note: "加州社区大学学生在UC转学中会被优先考虑。但专业必修课仍是前提。",
  pf_kr_note: "韩国大学学分由接收学校逐门审核。这个推荐只看GPA位置。",
  pf_credits_note: "UC转学要求60学分（junior）。你输入的是{n}学分。",
  pf_copy_summary: "复制结果摘要",
  rm_reverse_title: "从截止日期倒推计划",
  pf_grade_now_assumed: "按假设GPA的等级 {grade}（不是现在的等级）",
  rm_gpa_range_note: "GPA是区间输入，所需平均取决于区间内的位置。填准确GPA后才能确定。",
  rm_credits_assumed: "未输入学分，按60学分假设。",
  rm_deadline_passed: "这个目标学期的申请截止可能已经过了。请确认下一个申请周期。",
  pf_copy_fail: "复制失败，请发送截图。",
  pf_assumed_suffix: "（按假设GPA）",
  rm_deadline: "申请截止（官方统计）：{deadline} · 请到官方页面最终确认。",
  rm_deadline_unknown: "申请截止日期请到学校官方页面确认。我们不展示未确认的日期。",
  rm_terms_left: "距目标学期约{terms}个学期 · 课程安排需要{need}个学期",
  rm_feasible_ok: "按这个顺序修读，必修课可以在目标学期前完成。",
  rm_feasible_tight: "时间比较紧。有先修关系的课程要马上开始。",
  rm_feasible_no: "按现在的速度，必修课很难在目标学期前修完。考虑推迟目标学期或利用暑期学期。",
  rm_gpa_target: "GPA目标：以录取范围下限{target}为准，接下来30学分平均达到{need}以上即可。",
  rm_gpa_target_gate: "GPA目标：以最低标准{target}为准，接下来30学分平均达到{need}以上即可。",
  rm_gpa_impossible: "GPA目标{target}即使接下来30学分全A也难以达到。用课程完成度和学校组合来弥补。",
  rm_gpa_maintain: "你的GPA已超过目标基准{target}。接下来保持成绩即可。",
  rm_essay_now: "文书：现在就定主题并开始写初稿。",
  rm_essay_soon: "文书：计划在下学期前完成初稿。",
  rm_essay_late: "文书：已接近截止阶段，专注完成和润色。",
  rm_rec_ask: "推荐信：在截止前一个学期确定人选并提前告知。",
  rm_rec_none: "推荐信：这所学校不收推荐信或权重很低。请确认官方要求。",
  rm_term_label: "第{n}学期",
  wi_gpa_title: "如果GPA提高，等级会怎样？",
  wi_gpa_result: "假设GPA {delta}：等级 {before} → {after}（假设计算）",
  wi_btn: "查看假设情景", wi_btn_sub: "看看 GPA、课程、活动或文书改变时，等级和依据如何变化。实际答案不会改变。",
  wi_title: "假设情景", wi_sub: "点选想改变的项目，等级和各要素判定会立即重新计算。",
  wi_now: "现在", wi_after: "假设后", wi_reset: "重置假设", wi_back: "返回结果",
  wi_gpa_q: "如果 GPA 提高", wi_courses_q: "如果补上缺少的必修课", wi_courses_sub: "假设申请前修完。",
  wi_upper_q: "如果多修进阶课程", wi_upper_official_sub: "官方推荐课程，假设修完。",
  wi_upper_suggested_sub: "没有官方列表，以下是该专业通常有利的课程，不是官方要求。",
  wi_ec_q: "如果加强活动（EC）", wi_ec_assume: "假设长期活动 + 角色/成果 + 专业相关",
  wi_ec_assume_desc: "假设一项活动持续一年以上，有角色或成果，并与专业相关。",
  wi_essay_q: "如果完成文书", wi_essay_assume: "假设主题确定 + 初稿 + 已吸收反馈",
  wi_essay_assume_desc: "假设主题已定、初稿已写并吸收了反馈。",
  wi_already_strong: "已判定为强。",
  wi_elements_title: "各要素判定变化", wi_disclaimer: "这是假设计算。实际等级只按真实答案确定。",
  wi_same_grade: "等级字母相同，但准备度位置和要素判定已变化。",
  pos_top: "上段", pos_upper: "中上", pos_mid: "中段", pos_lower: "中下", pos_bottom: "下段",
  grade_position: "各要素准备度：{pos}。等级先适用要求上限。",
  comp_weight_high: "本诊断中的权重高", comp_weight_mid: "本诊断中的权重中等", comp_weight_low: "本诊断中的权重低", comp_weight_none: "本诊断中几乎不计",
  comp_upper_suggested: "没有官方推荐列表，按该专业通常有利的进阶课程判定，不是官方要求。",
  comp_ec_strong_next: "活动深度很强。在文书中具体展示成果与专业联系。",
  comp_essay_strong_next: "文书准备很强。现在按各校题目打磨。",
  chip_suggested: "竞争力课程", m1_suggested_desc: "该专业没有官方推荐列表。以下进阶课程通常有利，不是官方要求，但会影响竞争力判定。",
  p2_ec_outcome_q: "活动有成果或结果吗？", ec_outcome_none: "暂无", ec_outcome_participated: "参与·完成", ec_outcome_award: "获奖·入选·有成果",
  reason_ec_strong: "活动时长与角色都很强，与专业联系明确会更有利。",
  reason_essay_strong: "文书主题与初稿准备很强。",
  reason_upper_suggested_done: "虽非官方要求，但专业进阶课程齐备能提升竞争力。",
  reason_upper_suggested_gap: "虽非官方要求，但缺少进阶课程可能成为相对录取者的弱点。",
  reason_plus_offset: "活动与文书的强项部分弥补了其他弱点。",
  wi_realism: "已修{credits}学分的情况下，接下来30学分全A，GPA最多约提高+{max}。",
  rd_title: "复查记录",
  rd_change: "之前等级 {prev}（{date}）→ 现在 {now}",
  rd_same: "与上次诊断等级相同（{grade}，{date}）。更新成绩后变化会显示在这里。",
  rd_first: "本次等级已记录。下学期成绩更新后再次诊断，等级变化会显示在这里。",
  pf_copied: "摘要已复制，可以直接发给家长。",
  how1_t: "填写你的情况", how1_d: "现在的学校、GPA、希望专业即可，不需要先定目标学校。",
  how2_t: "推荐并对比学校", how2_d: "已核实学校按目前准备状态分组，并展示依据。只有GPA高于官方公布的录取范围时才会显示稳妥。",
  how3_t: "确认课程与等级", how3_d: "确认感兴趣学校的必修课，就能确定缺课和准备等级。"
});


/* ---------- 2026-12-27 round2: steps, trust, explore filters ---------- */
Object.assign(I18N.ko, {
  pf_step1_title: "어디서, 무엇을 공부하고 싶나요?",
  pf_step1_sub: "두 가지만 고르면 돼요. 학교를 정하지 않았어도 괜찮아요.",
  pf_step2_title: "지금 GPA는 어느 정도인가요?",
  pf_step2_sub: "정확한 숫자가 있으면 좋고, 구간만 골라도 추천받을 수 있어요.",
  pf_step3_title: "더 정확하게 볼까요? (선택)",
  pf_step3_sub: "건너뛰어도 바로 결과를 볼 수 있어요. 결과 화면에서 나중에 보강할 수도 있어요.",
  pf_step_next: "다음",
  pf_step_back: "이전",
  pf_skip_result: "건너뛰고 결과 보기",
  pf_credits_optional: "이수 학점 (선택)",
  home_trust2_title: "추천 전에, 범위를 먼저 알려드려요",
  home_trust_scope: "지금 학교 공식 요건을 확인한 범위는 {schools}개교 {majors}개 전공이에요. 그 밖의 학교는 등급 없이 표시돼요.",
  home_trust_evidence: "확인한 전공은 학교 공식 페이지 링크와 확인한 날짜를 함께 보여줘요. 합격자 GPA 범위는 학교 전체 합격자의 중간 50% 구간이에요.",
  home_trust_limits: "합격 확률은 숫자로 제시하지 않아요. 과목 인정 확정과 에세이 첨삭은 하지 않고, 비용은 학교 공식 페이지에서 확인해야 해요.",
  home_preview_title: "결과는 이런 구조로 나와요",
  home_preview_note: "아래는 구조 예시예요. 실제 학교나 학생 사례가 아니에요.",
  home_preview_school: "학교 이름 (예시)",
  home_preview_major: "희망 전공 · 검증 완료 · 필수 과목 12개 (예시)",
  home_preview_gpa: "내 GPA 3.72 · 합격자 중간 50% 3.60–3.90 (예시 숫자예요)",
  home_preview_reason: "이유 한 줄: GPA가 합격자 범위 안에 있어요.",
  home_preview_risk: "리스크 한 줄: 필수 과목 이수 여부를 아직 확인하지 않았어요.",
  home_preview_next: "다음 행동: 과목 확인하고 등급 확정하기",
  pf_next_action_title: "다음 행동은 하나예요",
  pf_next_action_cta: "{school} 과목 확인하고 등급 확정하기",
  pf_next_action_desc: "같은 과목으로 확인되는 경우 다른 학교 카드에도 반영될 수 있어요. 학교마다 과목 이름과 수준이 달라 다시 확인이 필요할 수 있어요.",
  pf_share: "결과 공유하기",
  pf_rediagnose: "성적 업데이트하고 다시 진단하기",
  pf_back_portfolio: "학교 추천으로 돌아가기",
  pf_supplement_title: "결과를 더 정확하게",
  pf_supplement_desc: "아직 입력하지 않은 선택 항목이 있어요: {items}. 채우면 그룹과 안내가 더 정확해져요.",
  pf_supplement_cta: "선택 항목 보강하기",
  pf_item_credits: "이수 학점", pf_item_term: "편입 희망 학기", pf_item_region: "희망 지역",
  pf_item_budget: "예산 범위", pf_item_residency: "거주 여부", pf_item_origin_state: "출신 주",
  pf_unverified_alert: "검증되면 알림 신청",
  pf_unverified_view: "학교 정보 보기",
  pf_unverified_verified_link: "지금 검증된 같은 계열 전공 보기",
  pf_adjacent_verified: "이 학교에서 검증이 끝난 전공",
  pf_share_footer: "그룹은 합격 가능성이 아니라 지금 준비 상태 기준이에요. 검증 범위 밖 학교는 등급이 없어요.",
  explore_filter_all: "전체", explore_filter_verified: "검증 전공 있는 학교", explore_filter_unverified: "아직 검증 전공 없는 학교",
  explore_filter_cat: "전공 계열", explore_sort_label: "정렬",
  explore_sort_verified: "검증 전공 많은 순", explore_sort_name: "이름순",
  explore_count: "{n}곳 표시 중",
  explore_major_filter_all: "전체 전공", explore_major_filter_verified: "검증 완료만",
  explore_no_match: "조건에 맞는 학교가 없어요. 필터를 바꿔보세요."
});
Object.assign(I18N.en, {
  pf_step1_title: "Where are you, and what do you want to study?",
  pf_step1_sub: "Just two picks. You don't need a target school yet.",
  pf_step2_title: "What is your GPA right now?",
  pf_step2_sub: "An exact number helps, but a range is enough to get matches.",
  pf_step3_title: "Want a sharper match? (optional)",
  pf_step3_sub: "Skip and see results now. You can add these later from the result screen.",
  pf_step_next: "Next",
  pf_step_back: "Back",
  pf_skip_result: "Skip and see results",
  pf_credits_optional: "Credits completed (optional)",
  home_trust2_title: "Before matching, here is the honest scope",
  home_trust_scope: "We have checked official requirements for {majors} majors at {schools} schools so far. Other schools are shown without grades.",
  home_trust_evidence: "Checked majors show the school's official page link and the date we checked it. Admitted GPA ranges are the middle 50% of admitted students school-wide.",
  home_trust_limits: "We never show an admission probability. We don't confirm credit articulation or edit essays, and costs must be checked on each school's official page.",
  home_preview_title: "Your result looks like this",
  home_preview_note: "This is a structure example, not a real school or student case.",
  home_preview_school: "School name (example)",
  home_preview_major: "Your major · Verified · 12 required courses (example)",
  home_preview_gpa: "Your GPA 3.72 · admitted middle 50% 3.60–3.90 (example numbers)",
  home_preview_reason: "One-line reason: your GPA is inside the admitted range.",
  home_preview_risk: "One-line risk: required-course completion is not checked yet.",
  home_preview_next: "Next action: check courses and confirm your grade",
  pf_next_action_title: "One next action",
  pf_next_action_cta: "Check courses at {school} and confirm your grade",
  pf_next_action_desc: "Courses confirmed as the same may carry over to other cards. Names and levels differ by school, so some courses need checking again.",
  pf_share: "Share result",
  pf_rediagnose: "Update grades and re-check",
  pf_back_portfolio: "Back to school matches",
  pf_supplement_title: "Sharpen this result",
  pf_supplement_desc: "Some optional items are still empty: {items}. Filling them makes groups and guidance more precise.",
  pf_supplement_cta: "Add optional details",
  pf_item_credits: "credits completed", pf_item_term: "target term", pf_item_region: "preferred region",
  pf_item_budget: "budget range", pf_item_residency: "residency", pf_item_origin_state: "origin state",
  pf_unverified_alert: "Notify me when verified",
  pf_unverified_view: "View school",
  pf_unverified_verified_link: "See verified majors in this area now",
  pf_adjacent_verified: "Verified majors at this school",
  pf_share_footer: "Groups reflect current readiness, not admission chances. Schools outside verified coverage have no grade.",
  explore_filter_all: "All", explore_filter_verified: "Has verified majors", explore_filter_unverified: "No verified majors yet",
  explore_filter_cat: "Major area", explore_sort_label: "Sort",
  explore_sort_verified: "Most verified majors", explore_sort_name: "Name",
  explore_count: "Showing {n} schools",
  explore_major_filter_all: "All majors", explore_major_filter_verified: "Verified only",
  explore_no_match: "No schools match these filters. Try changing them."
});
Object.assign(I18N.zh, {
  pf_step1_title: "你现在在哪里，想学什么？",
  pf_step1_sub: "只选两项就可以。还没定目标学校也没关系。",
  pf_step2_title: "你现在的GPA大概是多少？",
  pf_step2_sub: "有准确数字更好，只选区间也能获得推荐。",
  pf_step3_title: "想看得更准确吗？（可选）",
  pf_step3_sub: "跳过也能马上看结果。之后在结果页面也能补充。",
  pf_step_next: "下一步",
  pf_step_back: "上一步",
  pf_skip_result: "跳过，直接看结果",
  pf_credits_optional: "已修学分（可选）",
  home_trust2_title: "推荐之前，先说明范围",
  home_trust_scope: "目前能展示依据的范围是{schools}所学校{majors}个已核实专业。其他学校不显示等级。",
  home_trust_evidence: "已核实专业附官方来源链接和核实日期。录取GPA范围是学校整体录取者的中间50%区间。",
  home_trust_limits: "我们不提供录取概率数字。不确认学分认定、不修改文书，费用请到学校官方页面确认。",
  home_preview_title: "结果是这样的结构",
  home_preview_note: "以下是结构示例，不是真实学校或学生案例。",
  home_preview_school: "学校名称（示例）",
  home_preview_major: "希望专业 · 已核实 · 必修课12门（示例）",
  home_preview_gpa: "你的GPA 3.72 · 录取者中间50% 3.60–3.90（示例数字）",
  home_preview_reason: "理由一句：你的GPA在录取范围内。",
  home_preview_risk: "风险一句：必修课完成情况还没有确认。",
  home_preview_next: "下一步：确认课程并确定等级",
  pf_next_action_title: "下一步只有一个",
  pf_next_action_cta: "在{school}确认课程并确定等级",
  pf_next_action_desc: "确认是同一门课程时，可能会反映到其他卡片。各学校课程名称和程度不同，有些需要重新确认。",
  pf_share: "分享结果",
  pf_rediagnose: "更新成绩并重新诊断",
  pf_back_portfolio: "回到学校推荐",
  pf_supplement_title: "让结果更准确",
  pf_supplement_desc: "还有未填写的可选项：{items}。填好后分组和提示会更准确。",
  pf_supplement_cta: "补充可选项",
  pf_item_credits: "已修学分", pf_item_term: "希望转学学期", pf_item_region: "希望地区",
  pf_item_budget: "预算范围", pf_item_residency: "居住身份", pf_item_origin_state: "所在州",
  pf_unverified_alert: "核实后通知我",
  pf_unverified_view: "查看学校",
  pf_unverified_verified_link: "查看该方向已核实的专业",
  pf_adjacent_verified: "这所学校已核实的专业",
  pf_share_footer: "分组表示目前的准备状态，不是录取可能性。核实范围外的学校没有等级。",
  explore_filter_all: "全部", explore_filter_verified: "有已核实专业", explore_filter_unverified: "暂无已核实专业",
  explore_filter_cat: "专业方向", explore_sort_label: "排序",
  explore_sort_verified: "已核实专业多优先", explore_sort_name: "按名称",
  explore_count: "显示{n}所学校",
  explore_major_filter_all: "全部专业", explore_major_filter_verified: "只看已核实",
  explore_no_match: "没有符合条件的学校，请调整筛选。"
});


Object.assign(I18N.ko, {
  pf_recent_gpa_q: "최근 학기 GPA (선택, 성적 추세 확인용)",
  pf_apib_q: "AP·IB 이수 여부 (선택)",
  apib_none: "없음", apib_some: "있음", apib_unknown: "모르겠음",
  pf_apib_note: "AP·IB 학점 인정은 학교와 학과마다 달라요. 목표 학교 공식 정책에서 과목별로 확인하세요.",
  reason_trend_up: "최근 학기 GPA가 누적보다 높아요. 성적 추세는 긍정적으로 읽힐 수 있어요.",
  reason_trend_down: "최근 학기 GPA가 누적보다 낮아요. 남은 학기 회복 계획이 중요해요.",
  reason_test_score_entered: "영어 점수를 입력했어요. 학교별 최소 점수와 대조해야 확정돼요.",
  reason_sat_score_entered: "SAT 점수를 입력했어요. 학교별 최소 점수와 대조해야 확정돼요.",
  gate_sat: "SAT 조건",
  pf_unverified_all_link: "탐색에서 전체 보기·검색하기",
  pf_budget_check_title: "예산 확인 체크리스트",
  pf_budget_check_1: "학교 공식 비용 페이지에서 등록금과 생활비를 확인하세요.",
  pf_budget_check_2: "국제학생 재정지원 가능 여부와 신청 조건을 확인하세요.",
  pf_budget_check_3: "예산 범위 안인지는 이 확인이 끝나야 판단할 수 있어요. 검증되지 않은 비용 숫자는 보여주지 않아요."
});
Object.assign(I18N.en, {
  pf_recent_gpa_q: "Most recent term GPA (optional, for grade trend)",
  pf_apib_q: "AP / IB credit (optional)",
  apib_none: "None", apib_some: "Some", apib_unknown: "Not sure",
  pf_apib_note: "AP/IB credit acceptance varies by school and department. Check each subject against the target school's official policy.",
  reason_trend_up: "Your most recent term GPA is above your cumulative GPA. An upward trend can read positively.",
  reason_trend_down: "Your most recent term GPA is below your cumulative GPA. A recovery plan for remaining terms matters.",
  reason_test_score_entered: "English score entered. It is confirmed only against each school's minimum.",
  reason_sat_score_entered: "SAT score entered. It is confirmed only against each school's minimum.",
  gate_sat: "SAT requirement",
  pf_unverified_all_link: "See all and search in Explore",
  pf_budget_check_title: "Budget check list",
  pf_budget_check_1: "Check tuition and living costs on the school's official cost page.",
  pf_budget_check_2: "Check whether aid is available to international students and its conditions.",
  pf_budget_check_3: "Only after that check can budget fit be judged. We don't show unverified cost figures."
});
Object.assign(I18N.zh, {
  pf_recent_gpa_q: "最近一学期GPA（可选，用于看成绩趋势）",
  pf_apib_q: "AP·IB修读情况（可选）",
  apib_none: "没有", apib_some: "有", apib_unknown: "不确定",
  pf_apib_note: "AP·IB学分认定因学校和专业而异，请按目标学校官方政策逐门确认。",
  reason_trend_up: "最近一学期GPA高于累计GPA，上升趋势可能被积极看待。",
  reason_trend_down: "最近一学期GPA低于累计GPA，剩余学期的恢复计划很重要。",
  reason_test_score_entered: "已输入英语成绩，需要与各学校最低要求对照才能确定。",
  reason_sat_score_entered: "已输入SAT成绩，需要与各学校最低要求对照才能确定。",
  gate_sat: "SAT要求",
  pf_unverified_all_link: "在探索中查看全部·搜索",
  pf_budget_check_title: "预算确认清单",
  pf_budget_check_1: "到学校官方费用页面确认学费和生活费。",
  pf_budget_check_2: "确认国际学生能否申请资助及条件。",
  pf_budget_check_3: "完成这些确认后才能判断是否在预算内。我们不展示未核实的费用数字。"
});

Object.assign(I18N.ko, {
  rank_national: "U.S. News 2027 전국 {rank}위",
  rank_regional_west: "U.S. News 2027 서부 지역대학 {rank}위",
  rank_source_note: "학교 순서는 U.S. News Best Colleges 2027 National Universities 순위예요. Cal Poly SLO는 전국대학이 아닌 서부 지역대학 부문이라 맨 뒤에 따로 표시해요. 순위는 편입 난이도나 합격 가능성을 뜻하지 않아요.",
  explore_sort_ranking: "U.S. News 2027 순위순",
  home_start_simple: "진단 시작하기",
  home_more_links: "다른 메뉴",
  pf_apply_count_q: "몇 개 학교에 지원할 계획인가요? (선택)",
  pf_apply_count_unit: "{n}곳",
  pf_plan_title: "{n}곳 지원 조합 추천",
  pf_plan_ask: "지원할 학교 수를 고르면 상향·적정·안정 조합을 개수에 맞춰 추천해요.",
  pf_plan_mix: "추천 구성: 상향 {reach} · 적정·최소 기준 통과 {match} · 안정 {stable}", pf_plan_actual: "검증 범위 안에서 고른 학교 {picked}/{n}곳",
  pf_plan_reason: "상향만 몰리면 한 곳도 붙지 못할 위험이 크고, 안정만 고르면 기회를 놓쳐요. 상향·적정·안정을 나눠 담는 구성이에요. 그룹은 합격 확률이 아니라 지금 준비 상태예요.",
  pf_plan_shortage: "검증 범위 안에서는 이 구성을 다 채우지 못해요. 부족한 그룹은 검증 범위 밖 학교를 공식 확인해서 채워야 해요.",
  pf_plan_pick_reason: "추천 이유",
  pf_item_apply_count: "지원 학교 수"
});
Object.assign(I18N.en, {
  rank_national: "U.S. News 2027 National #{rank}",
  rank_regional_west: "U.S. News 2027 Regional West #{rank}",
  rank_source_note: "Schools are ordered by the U.S. News Best Colleges 2027 National Universities ranking. Cal Poly SLO is in the Regional Universities West category, not National Universities, so it is shown separately at the end. Rank is not transfer difficulty or admission chance.",
  explore_sort_ranking: "U.S. News 2027 rank",
  home_start_simple: "Start the check",
  home_more_links: "More",
  pf_apply_count_q: "How many schools do you plan to apply to? (optional)",
  pf_apply_count_unit: "{n} schools",
  pf_plan_title: "Recommended mix for {n} applications",
  pf_plan_ask: "Pick how many schools you will apply to and we will recommend a reach / match / safety mix for that count.",
  pf_plan_mix: "Recommended mix: reach {reach} · match / minimum met {match} · safety {stable}", pf_plan_actual: "Picked {picked} of {n} within verified coverage",
  pf_plan_reason: "All reach risks ending with no offer; all safety wastes opportunity. This mix spreads applications across reach, match, and safety. Groups show current readiness, not admission probability.",
  pf_plan_shortage: "The schools we have verified so far cannot fill this whole mix. Fill the missing group with schools outside that scope after checking official requirements.",
  pf_plan_pick_reason: "Why this pick",
  pf_item_apply_count: "number of applications"
});
Object.assign(I18N.zh, {
  rank_national: "U.S. News 2027 全国第{rank}名",
  rank_regional_west: "U.S. News 2027 西部地区大学第{rank}名",
  rank_source_note: "学校按 U.S. News Best Colleges 2027 全国大学排名排序。Cal Poly SLO 属于西部地区大学类别，不在全国大学榜单中，因此单独放在最后。排名不代表转学难度或录取可能性。",
  explore_sort_ranking: "按 U.S. News 2027 排名",
  home_start_simple: "开始诊断",
  home_more_links: "其他菜单",
  pf_apply_count_q: "计划申请几所学校？（可选）",
  pf_apply_count_unit: "{n}所",
  pf_plan_title: "{n}所学校的申请组合推荐",
  pf_plan_ask: "选择申请学校数量后，我们会按数量推荐冲刺·适中·稳妥组合。",
  pf_plan_mix: "推荐构成：冲刺 {reach} · 适中·达到最低标准 {match} · 稳妥 {stable}", pf_plan_actual: "在核实范围内已选 {picked}/{n} 所",
  pf_plan_reason: "全部冲刺可能一所都不录取，全部稳妥又会错失机会。这个组合把申请分散到冲刺、适中和稳妥。分组表示目前准备状态，不是录取概率。",
  pf_plan_shortage: "目前核实范围内无法凑满这个组合。缺少的分组需要在核实范围外查官方要求后补上。",
  pf_plan_pick_reason: "推荐理由",
  pf_item_apply_count: "申请学校数量"
});
/* 2026-12-27 home simplification: short lead, one trust line, evidence preview */
Object.assign(I18N.ko, {
  home_lead: "지금 학교·GPA·희망 전공만 알려주면, 맞는 학교를 상향·적정·안정으로 나눠 근거와 함께 보여줘요.",
  home_trust_short: "가입 없이 무료 · 확인한 요건은 학교 공식 페이지 링크와 확인 날짜를 공개해요",
  home_trust_method_link: "어떻게 확인하나요?",
  home_preview_title: "결과 미리보기",
  home_preview_note: "구조 예시예요. 실제 학교나 학생 사례가 아니에요.",
  home_preview_major: "컴퓨터공학 (예시)",
  home_preview_gpa_mine: "내 GPA 3.72",
  home_preview_gpa_range: "합격자 중간 50% 3.60–3.90",
  home_preview_why: "왜 적정인가요?",
  home_preview_ev1: "GPA가 합격자 범위 안에 있어요",
  home_preview_ev2: "필수 과목 12개 중 9개 충족 (예시)",
  home_preview_ev3: "권장 과목 2개가 남았어요. 채우면 등급이 오를 수 있어요",
  home_preview_risk: "아직 확인 안 한 과목이 있어 등급은 확정 전이에요",
  home_preview_next: "다음 행동: 빠진 과목 확인하기"
});
Object.assign(I18N.en, {
  home_lead: "Tell us your current school, GPA, and major area — we group schools that fit you into reach, match, and safety, with the evidence shown.",
  home_trust_short: "Free, no sign-up · Checked requirements link to the school's official page, with the date checked",
  home_trust_method_link: "How we check",
  home_preview_title: "Result preview",
  home_preview_note: "A structure example — not a real school or student case.",
  home_preview_major: "Computer Science (example)",
  home_preview_gpa_mine: "Your GPA 3.72",
  home_preview_gpa_range: "Admitted middle 50%: 3.60–3.90",
  home_preview_why: "Why match?",
  home_preview_ev1: "Your GPA is inside the admitted range",
  home_preview_ev2: "9 of 12 required courses done (example)",
  home_preview_ev3: "2 recommended courses left — finishing them can raise your grade",
  home_preview_risk: "Some courses are unchecked, so the grade is not final yet",
  home_preview_next: "Next action: check the missing courses"
});
Object.assign(I18N.zh, {
  home_lead: "告诉我们你现在的学校、GPA和希望专业，就能看到适合你的学校按冲刺·适中·稳妥分组，并附依据。",
  home_trust_short: "免费、无需注册 · 已核实要求附学校官方页面链接和核实日期",
  home_trust_method_link: "我们如何核实",
  home_preview_title: "结果预览",
  home_preview_note: "结构示例，不是真实学校或学生案例。",
  home_preview_major: "计算机科学（示例）",
  home_preview_gpa_mine: "你的GPA 3.72",
  home_preview_gpa_range: "录取者中间50%：3.60–3.90",
  home_preview_why: "为什么是适中？",
  home_preview_ev1: "你的GPA在录取范围内",
  home_preview_ev2: "必修课12门已完成9门（示例）",
  home_preview_ev3: "还剩2门推荐课，修完后等级可能上升",
  home_preview_risk: "还有课程未确认，等级尚未确定",
  home_preview_next: "下一步：确认缺少的课程"
});

/* 2026-12-28: English gate + integrated action plan on the result screen */
Object.assign(I18N.ko, {
  eng_banner_fail_t: "영어 조건이 아직 충족되지 않았어요",
  eng_banner_incomplete_t: "영어 조건 확인 전에는 판정이 미완성이에요",
  eng_banner_unknown_res_t: "국제학생 여부와 영어 조건 확인이 필요해요",
  grade_incomplete_note: "미확인 조건이 남아 있어 이 등급은 확정값이 아니에요. 아래 확인 항목을 채우면 범위가 좁혀져요.",
  reason_eng_below_min: "입력한 영어 점수({score})가 이 학교 최소 기준({min})보다 낮아요. 자격 리스크가 커요.",
  reason_eng_meets: "입력한 영어 점수({score})가 이 학교 기준({min})을 충족해요.",
  reason_eng_no_score: "영어 점수가 없어 영어 조건을 확정할 수 없어요. 점수를 입력하면 등급 범위가 좁혀져요.",
  reason_eng_unverified: "이 학교 영어 요건은 아직 공식 자료로 확인하지 못해 최소 점수를 안내하지 않아요.",
  reason_eng_comp_waiver_ok: "작문 과목 이수로 영어 시험을 대체할 수 있는 학교예요. 이수 과목이 학교 기준을 충족하는지 최종 확인하세요.",
  reason_eng_comp_waiver_unknown: "작문 이수로 영어 시험을 대체할 수 있는지는 이 학교 공식 기준 확인이 필요해요. 자동으로 면제로 보지 않았어요.",
  reason_eng_unparsed: "입력한 영어 점수를 시험 종류와 숫자로 읽지 못했어요. 예: TOEFL 95처럼 적어주세요.",
  reason_eng_test_not_accepted: "입력한 시험({test})은 이 학교에서 인정되지 않거나 인정 여부가 확인되지 않았어요.",
  reason_eng_recommended_below: "입력한 점수({score})가 이 학교 권장 수준({min})보다 낮아요. 최소 기준은 아니지만 보완이 필요해요.",
  reason_eng_recommended_meets: "입력한 점수({score})가 이 학교 권장 수준({min})에 닿아요.",
  reason_eng_not_required: "이 학교는 영어 시험이 필수가 아니에요.",
  reason_eng_comp_only: "이 학교는 영어 작문 2과목 이수로만 영어 조건을 채워요. 시험 점수로는 대신할 수 없어요.",
  reason_eng_residency_unknown: "거주 여부를 모르겠다고 해서 영어 조건이 적용되는지 확정하지 않았어요. 국제학생이면 영어 점수가 필요할 수 있어요.",
  reason_eng_no_min_submitted: "이 학교는 공식 최소 점수가 없어, 점수 제출 자체로 조건을 확인했어요.",
  reason_eng_score_unknown_min: "이 학교의 해당 시험 최소 점수가 확인되지 않아 입력 점수를 확정 판정에 쓰지 않았어요.",
  eng_req_min: "이 학교 최소 기준: {scores} (공식 출처 대조 {date})",
  eng_req_rec: "공식 최소 점수는 없고, 권장·전형 수준은 {scores}예요 (공식 출처 대조 {date}).",
  eng_req_none: "영어 시험이 필수가 아니에요 (공식 출처 대조 {date}).",
  eng_req_unverified: "이 학교 영어 요건은 아직 공식 자료로 확인하지 못했어요. 최소 점수는 학교 공식 페이지에서 확인하세요.",
  eng_req_comp_only: "영어 작문 I·II 동등 과목 이수가 필요하고, 시험 점수로는 대신할 수 없어요 (공식 출처 대조 {date}).",
  eng_req_no_min: "점수 제출은 필요하지만 공식 최소 점수는 없어요 (공식 출처 대조 {date}).",
  eng_waiver_two: "학교 기준 성적 이상으로 영어 작문 과목을 이수하면 시험을 대체할 수 있어요.",
  eng_waiver_check: "작문 이수로 대체 가능한지는 이 학교 공식 기준에서 확인해야 해요.",
  eng_my_score: "입력한 점수: {score}",
  eng_no_score_input: "입력한 영어 점수가 없어요.",
  eng_comp_input: "작문 이수 입력: {comp}",
  eng_next_take: "다음 행동: 필요한 시험을 보고 점수를 입력하거나, 대체 조건을 공식 페이지에서 확인하세요.",
  eng_next_retake: "다음 행동: 최소 기준 이상으로 다시 응시하거나, 대체 조건이 있는지 공식 페이지에서 확인하세요.",
  eng_next_check_official: "다음 행동: 학교 공식 영어 요건 페이지에서 최소 점수와 대체 조건을 확인하세요.",
  eng_next_enter: "다음 행동: 시험 이름과 점수를 함께 입력하세요. 예: TOEFL 95, IELTS 6.5, Duolingo 120.",
  eng_next_residency: "다음 행동: 거주 여부(국제학생인지)를 먼저 확정하세요. 그에 따라 영어 조건 적용 여부가 갈려요.",
  eng_subscore_note: "영역별 최소 점수가 있는 학교예요. 총점과 함께 영역 점수도 공식 기준과 대조하세요.",
  eng_domestic_na: "국내 학생으로 입력해서 영어 시험 조건은 적용하지 않았어요.",
  q6_unknown_hint: "거주 여부를 아직 확정하지 않아서 영어 조건도 함께 물어요. 국제학생이 아니면 비워둬도 돼요.",
  q6_score_hint: "시험 이름과 점수를 함께 적어주세요. 예: TOEFL 95, IELTS 6.5, Duolingo 120. 아직 안 봤으면 비워두세요.",
  r_english: "영어 조건", eng_score_none: "점수 없음",
  up_english: "영어 조건을 먼저 확정하면 등급이 또렷해져요.",
  aha_eng_fail: "영어 점수가 이 학교 최소 기준보다 낮아요. 이 조건부터 해결해야 해요.",
  plan_title: "지금부터 할 일 정리",
  plan_sub: "지금 입력한 내용을 기준으로, 먼저 할 일부터 정리했어요.",
  plan_verdict_t: "한줄 판정",
  plan_verdict_no_grade: "아직 등급을 내리지 않아요. 아래 확인 항목부터 채워주세요.",
  plan_courses_t: "부족한 과목과 학기 배치",
  plan_no_missing: "빠진 필수 과목은 없어요.",
  plan_missing_list: "미이수 필수: {list}",
  plan_unknown_courses: "미확인 필수 {n}개: {list}. 이수 여부를 확인하면 판정이 확정돼요.",
  plan_rec_missing: "아직 안 들은 권장·상위 과목: {list}",
  plan_rec_unconfirmed: "이수 여부를 확인하면 경쟁력 판단이 또렷해지는 권장·상위 과목: {list}",
  plan_rec_suggested_note: "위 권장 목록은 학교 공식 목록이 아니라 전공 준비를 돕는 일반 제안이에요. 필수 요건은 아니에요.",
  plan_term_this: "이번 학기 제안",
  plan_term_next: "다음 학기 제안",
  plan_term_later: "그다음 학기 제안",
  plan_roadmap_note: "선수과목 순서와 학기당 4과목 기준으로 나눈 제안이에요. 실제 개설 여부와 학점 인정은 현재 학교와 목표 학교에서 확인하세요.",
  plan_gpa_t: "GPA 위치와 목표",
  plan_gpa_no_input: "GPA를 입력하지 않아 위치를 판단할 수 없어요. 정확한 GPA를 넣으면 합격자 범위·최소 기준과 대조해요.",
  plan_gpa_target_range: "목표 구간: 공개된 합격자 중간 범위 {range} 안에 드는 것이에요.",
  plan_gpa_target_min: "최소 기준 {min}을 넘기는 것이 먼저예요. 합격자 범위는 공식 공개되지 않았어요.",
  plan_gpa_no_target: "이 학교는 합격자 GPA 범위와 최소 기준을 공식 공개하지 않아 목표 숫자를 만들지 않아요.",
  plan_english_t: "영어·시험 상태",
  plan_ec_essay_t: "활동·에세이 준비",
  plan_ec_essay_na: "이 학교는 활동·에세이를 심사 요소로 크게 쓰지 않아요. 과목과 GPA가 먼저예요.",
  plan_risks_t: "가장 큰 리스크",
  risk_eng_fail: "영어 점수가 최소 기준보다 낮아 자격 리스크가 커요.",
  risk_eng_incomplete: "영어 조건이 미확인이라 판정이 미완성이에요.",
  risk_gpa_below: "GPA가 합격자 범위나 최소 기준보다 낮아요.",
  risk_missing_req: "필수 과목 {n}개가 아직 미이수예요.",
  risk_schedule: "남은 학기에 비해 빠진 과목 일정이 빡빡하거나 불가능해요.",
  risk_unknown_courses: "미확인 과목 {n}개가 등급을 바꿀 수 있어요.",
  risk_credits: "이수 학점이 최소 기준에 못 미쳐요.",
  risk_cbelow: "필수 과목 중 C 이하 성적이 있어 재수강 검토가 필요해요.",
  risk_unverified: "이 전공 요건은 아직 공식 출처 대조 전이라 등급을 내지 않아요.",
  risk_ec_essay: "활동·에세이 준비가 얇거나 아직 입력되지 않았어요.",
  risk_trap: "과목 종류(미적분 기반·실험 포함 등) 확인이 안 된 항목이 있어요.",
  risk_none: "지금 입력 기준으로 큰 리스크는 보이지 않아요. 예정 과목을 실제로 이수하는 것이 중요해요.",
  plan_checklist_t: "학기별 체크리스트",
  check_this_t: "이번 학기",
  check_next_t: "다음 학기",
  check_courses: "수강·확정할 과목: {list}",
  check_eng: "영어 시험 일정 잡고 점수 입력하기",
  check_eng_official: "학교 공식 페이지에서 영어 최소 점수·대체 조건 확인하기",
  check_residency: "국제학생 여부 확정하기",
  check_gpa: "남은 과목 성적으로 GPA 끌어올리기",
  check_ec: "활동 기간·역할·전공 관련성 입력하고 깊이 키우기",
  check_essay: "에세이 소재 정하고 초안 쓰기",
  check_confirm_unknown: "미확인 과목 이수 여부 확인하기",
  check_none: "새로 할 일은 없어요. 예정 과목을 이수하고 성적을 지키세요.",
  check_next_none: "다음 학기 과목은 이번 학기 이수 결과에 따라 다시 배치하세요."
});
Object.assign(I18N.en, {
  eng_banner_fail_t: "The English requirement is not met yet",
  eng_banner_incomplete_t: "This result is incomplete until the English requirement is checked",
  eng_banner_unknown_res_t: "We need to confirm whether you are an international student and whether English testing applies",
  grade_incomplete_note: "Some items are still unconfirmed, so treat this grade as provisional. The checks below will narrow it down.",
  reason_eng_below_min: "Your English score ({score}) is below this school's minimum ({min}). This is a major eligibility risk.",
  reason_eng_meets: "Your English score ({score}) meets this school's standard ({min}).",
  reason_eng_no_score: "Without an English score we cannot confirm the English requirement. Enter a score to narrow the grade range.",
  reason_eng_unverified: "We have not verified this school's English requirement yet, so we do not list a minimum score.",
  reason_eng_comp_waiver_ok: "At this school, composition coursework can replace the English test. Confirm your courses meet the school's grade standard.",
  reason_eng_comp_waiver_unknown: "We have not confirmed that composition coursework waives the test at this school, so we did not count it as a waiver.",
  reason_eng_unparsed: "We could not read your English score as a test name plus number. Write it like TOEFL 95.",
  reason_eng_test_not_accepted: "The test you entered ({test}) is not accepted here, or its acceptance is not confirmed.",
  reason_eng_recommended_below: "Your score ({score}) is below this school's recommended level ({min}). It is not a hard minimum, but it needs work.",
  reason_eng_recommended_meets: "Your score ({score}) reaches this school's recommended level ({min}).",
  reason_eng_not_required: "This school does not require an English test.",
  reason_eng_comp_only: "This school meets the English requirement only through two composition courses. A test score cannot replace them.",
  reason_eng_residency_unknown: "Since residency is unconfirmed, we cannot tell yet whether English testing applies to you. International students usually need a score.",
  reason_eng_no_min_submitted: "This school has no official minimum, so submitting a score confirms this requirement.",
  reason_eng_score_unknown_min: "The minimum for this test here is not confirmed, so we did not use your score for a firm judgment.",
  eng_req_min: "This school's minimum: {scores} (checked against official sources {date})",
  eng_req_rec: "There is no official minimum; the recommended / typical level is {scores} (checked {date}).",
  eng_req_none: "An English test is not required (checked {date}).",
  eng_req_unverified: "This school's English requirement has not been checked against official sources yet, so we do not show a minimum. Check the school's official page.",
  eng_req_comp_only: "English Composition I and II equivalents are required; a test score cannot replace them (checked {date}).",
  eng_req_no_min: "A score must be submitted, but there is no official minimum (checked {date}).",
  eng_waiver_two: "Composition courses completed at or above the school's grade standard can replace the test.",
  eng_waiver_check: "Check this school's official rules to see whether composition coursework can replace the test.",
  eng_my_score: "Score you entered: {score}",
  eng_no_score_input: "No English score entered.",
  eng_comp_input: "Composition input: {comp}",
  eng_next_take: "Next step: take the required test and enter your score, or check the official page for an alternative.",
  eng_next_retake: "Next step: retake the test to reach the minimum, or check the official page for an alternative.",
  eng_next_check_official: "Next step: check the minimum score and alternatives on the school's official English-requirement page.",
  eng_next_enter: "Next step: enter the test name and score together, e.g. TOEFL 95, IELTS 6.5, Duolingo 120.",
  eng_next_residency: "Next step: confirm whether you are an international student first. That decides whether English testing applies.",
  eng_subscore_note: "This school also has per-section minimums. Compare your section scores with the official standard, not just the total.",
  eng_domestic_na: "You entered as a domestic student, so the English test requirement was not applied.",
  q6_unknown_hint: "Residency is not confirmed yet, so we ask about English too. Leave it blank if you are not an international student.",
  q6_score_hint: "Write the test name and score together, e.g. TOEFL 95, IELTS 6.5, Duolingo 120. Leave blank if you have not taken one.",
  r_english: "English requirement", eng_score_none: "No score",
  up_english: "Confirm the English requirement first to firm up the grade.",
  aha_eng_fail: "Your English score is below this school's minimum. Fix this requirement first.",
  plan_title: "Your action plan from here",
  plan_sub: "Based on what you entered, here is what to do first.",
  plan_verdict_t: "One-line verdict",
  plan_verdict_no_grade: "No grade yet. Fill in the checks below first.",
  plan_courses_t: "Missing courses and term placement",
  plan_no_missing: "No required courses are missing.",
  plan_missing_list: "Required, not taken: {list}",
  plan_unknown_courses: "{n} required courses are unconfirmed: {list}. Confirm them to firm up the judgment.",
  plan_rec_missing: "Recommended / upper courses not yet taken: {list}",
  plan_rec_unconfirmed: "Recommended / upper courses to confirm so competitiveness can be judged: {list}",
  plan_rec_suggested_note: "The list above is a general major-prep suggestion, not this school's official list. These are not requirements.",
  plan_term_this: "This term (suggested)",
  plan_term_next: "Next term (suggested)",
  plan_term_later: "Later term (suggested)",
  plan_roadmap_note: "Suggested placement by prerequisite order, up to 4 courses per term. Confirm course availability and credit acceptance with your current school and the target school.",
  plan_gpa_t: "GPA position and target",
  plan_gpa_no_input: "No GPA entered, so we cannot judge your position. Enter an exact GPA to compare it with the admitted range and minimum.",
  plan_gpa_target_range: "Aim for the published admitted middle range: {range}.",
  plan_gpa_target_min: "First clear the minimum, {min}. The admitted range is not officially published.",
  plan_gpa_no_target: "This school does not officially publish an admitted GPA range or minimum, so we do not invent a target number.",
  plan_english_t: "English / test status",
  plan_ec_essay_t: "Activities and essay readiness",
  plan_ec_essay_na: "This school does not weigh activities and essays heavily. Courses and GPA come first.",
  plan_risks_t: "Biggest risks",
  risk_eng_fail: "Your English score is below the minimum — a major eligibility risk.",
  risk_eng_incomplete: "The English requirement is unconfirmed, so this judgment is incomplete.",
  risk_gpa_below: "Your GPA is below the admitted range or the minimum.",
  risk_missing_req: "{n} required courses are not taken yet.",
  risk_schedule: "The missing-course schedule is tight or impossible for the terms left.",
  risk_unknown_courses: "{n} unconfirmed courses could change the grade.",
  risk_credits: "Completed credits fall short of the minimum.",
  risk_cbelow: "A required course has a C or below; consider retaking it.",
  risk_unverified: "This major's requirements are not yet checked against official sources, so no grade is given.",
  risk_ec_essay: "Activity / essay preparation is thin or not entered yet.",
  risk_trap: "Some course types (calculus-based, lab included, etc.) are unconfirmed.",
  risk_none: "No major risk shows in what you entered. Completing planned courses is what matters now.",
  plan_checklist_t: "Term-by-term checklist",
  check_this_t: "This term",
  check_next_t: "Next term",
  check_courses: "Take / confirm these courses: {list}",
  check_eng: "Schedule the English test and enter your score",
  check_eng_official: "Check the English minimum and alternatives on the school's official page",
  check_residency: "Confirm whether you are an international student",
  check_gpa: "Lift your GPA with the grades left this term",
  check_ec: "Enter activity duration / role / major relevance and deepen one activity",
  check_essay: "Pick an essay topic and write a draft",
  check_confirm_unknown: "Confirm whether the unconfirmed courses are done",
  check_none: "Nothing new to add. Complete planned courses and protect your grades.",
  check_next_none: "Place next term's courses again once this term's results are in."
});
Object.assign(I18N.zh, {
  eng_banner_fail_t: "英语条件尚未满足",
  eng_banner_incomplete_t: "英语条件确认前，这个判断尚未完成",
  eng_banner_unknown_res_t: "需要确认是否为国际学生以及是否适用英语条件",
  grade_incomplete_note: "仍有未确认的条件，因此该等级不是最终结论。补齐下面的确认项后范围会缩小。",
  reason_eng_below_min: "你输入的英语成绩（{score}）低于该校最低标准（{min}），资格风险较大。",
  reason_eng_meets: "你输入的英语成绩（{score}）达到了该校标准（{min}）。",
  reason_eng_no_score: "没有英语成绩，无法确认英语条件。输入成绩后等级范围会缩小。",
  reason_eng_unverified: "该校英语要求尚未核实，因此暂不列出最低分数。",
  reason_eng_comp_waiver_ok: "该校可用写作课替代英语考试。请确认你的课程达到学校成绩标准。",
  reason_eng_comp_waiver_unknown: "写作课能否替代考试需要查该校官方标准，我们没有自动视为豁免。",
  reason_eng_unparsed: "无法把输入读成考试名称加分数。请写成 TOEFL 95 这样的格式。",
  reason_eng_test_not_accepted: "你输入的考试（{test}）在该校不被接受，或接受与否尚未确认。",
  reason_eng_recommended_below: "你的成绩（{score}）低于该校建议水平（{min}）。这不是硬性最低，但需要补强。",
  reason_eng_recommended_meets: "你的成绩（{score}）达到了该校建议水平（{min}）。",
  reason_eng_not_required: "该校不要求英语考试。",
  reason_eng_comp_only: "该校只能用两门英语写作课满足英语条件，考试分数不能替代。",
  reason_eng_residency_unknown: "你对居住身份不确定，因此我们没有断定是否适用英语条件。国际学生可能需要成绩。",
  reason_eng_no_min_submitted: "该校没有官方最低分数，提交成绩即可确认此项。",
  reason_eng_score_unknown_min: "该校此考试的最低分数尚未确认，因此没有用你的成绩下确定结论。",
  eng_req_min: "该校最低标准：{scores}（与官方来源核对 {date}）",
  eng_req_rec: "没有官方最低分数，建议/典型水平为 {scores}（核对 {date}）。",
  eng_req_none: "不要求英语考试（核对 {date}）。",
  eng_req_unverified: "该校英语要求尚未与官方来源核对，因此不展示最低分数。请查看学校官方页面。",
  eng_req_comp_only: "需要修完 English Composition I·II 等同课程，考试分数不能替代（核对 {date}）。",
  eng_req_no_min: "需要提交成绩，但没有官方最低分数（核对 {date}）。",
  eng_waiver_two: "以达到学校成绩标准的成绩修完英语写作课，可以替代考试。",
  eng_waiver_check: "写作课能否替代考试，需要查该校官方标准。",
  eng_my_score: "你输入的成绩：{score}",
  eng_no_score_input: "尚未输入英语成绩。",
  eng_comp_input: "写作课输入：{comp}",
  eng_next_take: "下一步：参加所需考试并输入成绩，或在官方页面确认替代条件。",
  eng_next_retake: "下一步：重考达到最低标准，或在官方页面确认是否有替代条件。",
  eng_next_check_official: "下一步：在学校官方英语要求页面确认最低分数和替代条件。",
  eng_next_enter: "下一步：把考试名称和分数一起输入，例如 TOEFL 95、IELTS 6.5、Duolingo 120。",
  eng_next_residency: "下一步：先确认是否为国际学生，这决定是否适用英语条件。",
  eng_subscore_note: "该校还有各单项最低分数。请把单项分数也与官方标准对照，不只看总分。",
  eng_domestic_na: "你以国内学生身份输入，因此没有适用英语考试条件。",
  q6_unknown_hint: "居住身份尚未确认，所以一并询问英语条件。如果不是国际学生，可以留空。",
  q6_score_hint: "请把考试名称和分数一起写，例如 TOEFL 95、IELTS 6.5、Duolingo 120。还没考就留空。",
  r_english: "英语条件", eng_score_none: "无成绩",
  up_english: "先确认英语条件，等级才会明确。",
  aha_eng_fail: "你的英语成绩低于该校最低标准，先解决这一项。",
  plan_title: "从现在开始的行动整理",
  plan_sub: "根据你输入的内容，先整理最该先做的事。",
  plan_verdict_t: "一句话结论",
  plan_verdict_no_grade: "暂不给出等级，先补齐下面的确认项。",
  plan_courses_t: "缺少的课程与学期安排",
  plan_no_missing: "没有缺少的必修课。",
  plan_missing_list: "未修必修：{list}",
  plan_unknown_courses: "{n} 门必修课未确认：{list}。确认后结论才能确定。",
  plan_rec_missing: "尚未修的建议/高阶课程：{list}",
  plan_rec_unconfirmed: "确认是否已修后能更清楚判断竞争力的建议/高阶课程：{list}",
  plan_rec_suggested_note: "上面的建议清单不是学校官方清单，而是专业准备的一般建议，不是必修要求。",
  plan_term_this: "本学期建议",
  plan_term_next: "下学期建议",
  plan_term_later: "之后学期建议",
  plan_roadmap_note: "按先修顺序、每学期最多 4 门课给出的建议安排。实际开课与学分认定请向现在学校和目标学校确认。",
  plan_gpa_t: "GPA 位置与目标",
  plan_gpa_no_input: "未输入 GPA，无法判断位置。输入确切 GPA 后可与录取范围和最低标准对照。",
  plan_gpa_target_range: "目标：进入已公布的录取中间范围 {range}。",
  plan_gpa_target_min: "先超过最低标准 {min}。录取范围未官方公布。",
  plan_gpa_no_target: "该校未官方公布录取 GPA 范围和最低标准，因此我们不编造目标数字。",
  plan_english_t: "英语/考试状态",
  plan_ec_essay_t: "活动与文书准备",
  plan_ec_essay_na: "该校不太看重活动与文书，课程和 GPA 优先。",
  plan_risks_t: "最大风险",
  risk_eng_fail: "英语成绩低于最低标准，资格风险较大。",
  risk_eng_incomplete: "英语条件未确认，这个判断尚未完成。",
  risk_gpa_below: "GPA 低于录取范围或最低标准。",
  risk_missing_req: "{n} 门必修课尚未修。",
  risk_schedule: "相对于剩余学期，缺课安排很紧或无法完成。",
  risk_unknown_courses: "{n} 门未确认课程可能改变等级。",
  risk_credits: "已修学分未达到最低标准。",
  risk_cbelow: "有必修课成绩在 C 或以下，建议考虑重修。",
  risk_unverified: "该专业要求尚未与官方来源核对，因此不给出等级。",
  risk_ec_essay: "活动/文书准备较薄弱或尚未输入。",
  risk_trap: "有些课程类型（微积分基础、含实验等）尚未确认。",
  risk_none: "按目前输入看不到大风险，现在重要的是完成计划中的课程。",
  plan_checklist_t: "分学期清单",
  check_this_t: "本学期",
  check_next_t: "下学期",
  check_courses: "修读/确认这些课程：{list}",
  check_eng: "安排英语考试并输入成绩",
  check_eng_official: "在学校官方页面确认英语最低分数与替代条件",
  check_residency: "确认是否为国际学生",
  check_gpa: "用本学期剩余成绩提升 GPA",
  check_ec: "输入活动时长/角色/专业相关性，并深化一项活动",
  check_essay: "定文书主题并写初稿",
  check_confirm_unknown: "确认未确认课程是否已修",
  check_none: "没有新增事项。完成计划课程并保持成绩。",
  check_next_none: "本学期结果出来后再重新安排下学期课程。"
});


/* 2026-12-28 review fixes + at-a-glance summary + school recommendations */
Object.assign(I18N.ko, {
  eng_kind_min: "이 학교는 영어 최소 기준이 있어요: {scores} (학교 공식 자료 대조 {date})",
  eng_kind_rec_req: "이 학교는 영어 점수 제출은 필요하지만 공식 최소 점수는 없어요. 권장 수준은 {scores}예요 (학교 공식 자료 대조 {date}).",
  eng_kind_rec_req_nomin: "이 학교는 영어 점수 제출은 필요하지만 공식 최소 점수는 없어요 (학교 공식 자료 대조 {date}).",
  eng_kind_rec_opt: "이 학교는 영어 점수 제출이 필수가 아니에요. 내면 권장 수준은 {scores}예요 (학교 공식 자료 대조 {date}).",
  eng_kind_not_req: "이 학교는 영어 점수 제출이 필수가 아니에요 (학교 공식 자료 대조 {date}).",
  eng_kind_not_req_strong: "이 학교는 영어 점수 제출이 필수가 아니지만 강력히 권장해요. 공식 최소 점수는 없어요 (학교 공식 자료 대조 {date}).",
  eng_kind_not_req_typical: "이 학교는 영어 점수 제출이 필수가 아니에요. 합격자들이 보통 낸 수준은 {scores}예요 (학교 공식 자료 대조 {date}).",
  eng_kind_rec_opt_middle: "이 학교는 영어 점수 제출이 필수가 아니에요. 합격자 중간 50% 범위는 {scores}예요 (학교 공식 자료 대조 {date}).",
  eng_kind_comp_only: "이 학교는 영어 작문 I·II 동등 과목 이수로만 영어 조건을 채워요. 시험 점수로는 대신할 수 없어요 (학교 공식 자료 대조 {date}).",
  eng_kind_req_unverified: "이 학교는 영어 점수 제출이 필요하지만, 최소 점수는 공식 확인이 필요해요 (학교 공식 자료 대조 {date}).",
  eng_kind_unverified: "이 학교 영어 요건은 공식 확인이 필요해요. 최소 점수를 안내하지 않아요.",
  reason_eng_rec_below_info: "입력한 점수({score})는 권장 수준({min})보다 낮지만, 이 학교는 점수 제출이 필수가 아니에요. 참고로만 보세요.",
  eng_next_rec_req: "다음 행동: 공식 최소는 없어요. 권장 수준에 가까울수록 유리하니, 여유가 되면 점수를 올려보세요.",
  eng_next_rec_opt: "다음 행동: 필수는 아니에요. 여유가 있을 때 점수를 올리면 참고 자료로 더 좋아져요.",
  wi_eng_title: "영어 조건이 등급을 막고 있어요",
  wi_eng_body: "아래 토글을 바꿔도 영어 조건이 확정되기 전에는 등급이 이 이상 오르지 않아요.",
  sum_title: "한눈에 보기",
  sum_grade: "준비 등급",
  sum_courses: "추가하면 좋은 과목",
  sum_courses_none: "지금은 더 들을 권장·상위 과목이 보이지 않아요.",
  sum_courses_official: "학교 공식 권장 목록이에요.",
  sum_courses_suggested: "학교 공식 목록이 아니라 전공 준비를 돕는 일반 제안이에요.",
  sum_ec: "하면 좋은 활동",
  sum_ec_none: "이 학교는 활동을 크게 보지 않아요. 과목과 GPA가 먼저예요.",
  sum_essay: "에세이 중요성",
  sum_essay_high: "이 학교는 에세이를 중요하게 봐요. 소재와 초안을 일찍 준비하세요.",
  sum_essay_mid: "이 학교는 에세이를 어느 정도 봐요. 과목·GPA와 함께 준비하세요.",
  sum_essay_low: "이 학교는 에세이 비중이 낮아요. 과목과 GPA가 먼저예요.",
  sum_essay_none: "이 학교는 에세이를 거의 보지 않아요.",
  sum_boost: "경쟁력을 올리는 순서",
  boost_upper: "권장·상위 과목 채우기",
  boost_none: "지금은 예정 과목을 이수하고 성적을 지키는 것이 가장 중요해요.",
  comp_ec_entered: "활동 정보를 입력했어요. 깊이는 위 한눈 요약과 등급 이유에 반영돼요.",
  comp_essay_entered: "에세이 준비 상태를 입력했어요. 반영 비중은 위 한눈 요약에서 확인하세요.",
  comp_not_entered: "아직 입력하지 않았어요. 입력하면 등급 근거가 또렷해져요.",
  rec_title: "함께 지원해볼 학교",
  rec_sub: "희망 학교 진단이 중심이고, 아래는 같은 전공 계열에서 검증된 전공이 있는 학교만 골랐어요. 등급은 지금 입력한 스펙 기준 준비 상태예요.",
  rec_tier_stable: "안정", rec_tier_match: "적정", rec_tier_reach: "소신",
  rec_grade: "준비 등급 {grade}",
  rec_gpa_range: "내 GPA {mine} · 합격자 중간 범위 {range}",
  rec_gpa_min: "최소 GPA 기준 {min} (합격자 범위 미공개)",
  rec_gpa_none: "합격자 GPA 범위·최소 기준 미공개",
  rec_req_done: "필수 과목 {done}/{total} 충족 · 미이수 {missing}개",
  rec_unknowns: "미확인 항목 {n}개",
  rec_english_ok: "영어 조건 확인됨",
  rec_english_unknown: "영어 조건 미확인",
  rec_english_fail: "영어 점수가 이 학교 최소 기준보다 낮음",
  rec_english_na: "영어 점수 제출이 필수가 아님",
  rec_few: "검증된 전공이 있는 비교 가능 학교가 {n}곳뿐이라 가능한 만큼만 보여드려요. 미검증 학교는 등급을 확정하지 않아 넣지 않았어요.",
  rec_none: "같은 전공 계열에서 검증된 전공이 있는 비교 학교를 찾지 못했어요. 미검증 학교는 등급을 확정하지 않아 추천에 넣지 않아요."
});
Object.assign(I18N.en, {
  eng_kind_min: "This school has an English minimum: {scores} (checked against official school sources {date})",
  eng_kind_rec_req: "This school requires an English score, but there is no official minimum. The recommended level is {scores} (checked {date}).",
  eng_kind_rec_req_nomin: "This school requires an English score, but there is no official minimum (checked {date}).",
  eng_kind_rec_opt: "An English score is not required here. If you submit one, the recommended level is {scores} (checked {date}).",
  eng_kind_not_req: "An English score is not required here (checked {date}).",
  eng_kind_not_req_strong: "An English score is not required here, but it is strongly recommended. There is no official minimum (checked {date}).",
  eng_kind_not_req_typical: "An English score is not required here. Successful applicants have typically shown {scores} (checked {date}).",
  eng_kind_rec_opt_middle: "An English score is not required here. The admitted middle 50% range is {scores} (checked {date}).",
  eng_kind_comp_only: "This school meets the English requirement only through English Composition I and II equivalents. A test score cannot replace them (checked {date}).",
  eng_kind_req_unverified: "This school requires an English score, but the minimum needs an official check (checked {date}).",
  eng_kind_unverified: "This school's English requirement needs an official check. We do not list a minimum score.",
  reason_eng_rec_below_info: "Your score ({score}) is below the recommended level ({min}), but a score is not required here. Treat this as reference only.",
  eng_next_rec_req: "Next step: there is no official minimum. Getting closer to the recommended level helps, so raise your score if you have time.",
  eng_next_rec_opt: "Next step: this is optional. A higher score only helps as supporting material if you have time.",
  wi_eng_title: "The English requirement is holding the grade down",
  wi_eng_body: "Even with the toggles below, the grade cannot rise further until the English requirement is settled.",
  sum_title: "At a glance",
  sum_grade: "Readiness grade",
  sum_courses: "Courses worth adding",
  sum_courses_none: "No further recommended / upper courses stand out right now.",
  sum_courses_official: "From this school's official recommended list.",
  sum_courses_suggested: "A general major-prep suggestion, not this school's official list.",
  sum_ec: "Activities worth doing",
  sum_ec_none: "This school does not weigh activities heavily. Courses and GPA come first.",
  sum_essay: "How much the essay matters",
  sum_essay_high: "This school weighs essays heavily. Start your topic and draft early.",
  sum_essay_mid: "Essays count for a fair amount here. Prepare them alongside courses and GPA.",
  sum_essay_low: "Essays carry little weight here. Courses and GPA come first.",
  sum_essay_none: "This school barely looks at essays.",
  sum_boost: "What lifts competitiveness, in order",
  boost_upper: "Fill in recommended / upper courses",
  boost_none: "Completing planned courses and protecting your grades matters most now.",
  comp_ec_entered: "Activity details entered. Depth is reflected in the summary above and the grade reasons.",
  comp_essay_entered: "Essay readiness entered. See the summary above for how much it counts here.",
  comp_not_entered: "Not entered yet. Adding it makes the grade basis clearer.",
  rec_title: "Schools to apply to alongside",
  rec_sub: "Your target-school check stays the main result. Below are only schools with a verified major in the same field, graded on the profile you entered.",
  rec_tier_stable: "Safety", rec_tier_match: "Match", rec_tier_reach: "Reach",
  rec_grade: "Readiness grade {grade}",
  rec_gpa_range: "Your GPA {mine} · admitted middle range {range}",
  rec_gpa_min: "Minimum GPA {min} (admitted range not published)",
  rec_gpa_none: "Admitted GPA range / minimum not published",
  rec_req_done: "Required courses {done}/{total} met · {missing} not taken",
  rec_unknowns: "{n} unconfirmed items",
  rec_english_ok: "English requirement confirmed",
  rec_english_unknown: "English requirement unconfirmed",
  rec_english_fail: "English score below this school's minimum",
  rec_english_na: "English score not required",
  rec_few: "Only {n} comparable schools have a verified major, so this is all we can show. Unverified schools are left out rather than graded.",
  rec_none: "No comparable school with a verified major in this field was found. Unverified schools are not recommended with a made-up grade."
});
Object.assign(I18N.zh, {
  eng_kind_min: "该校有英语最低标准：{scores}（与学校官方资料核对 {date}）",
  eng_kind_rec_req: "该校需要提交英语成绩，但没有官方最低分数。建议水平为 {scores}（核对 {date}）。",
  eng_kind_rec_req_nomin: "该校需要提交英语成绩，但没有官方最低分数（核对 {date}）。",
  eng_kind_rec_opt: "该校不要求提交英语成绩。如提交，建议水平为 {scores}（核对 {date}）。",
  eng_kind_not_req: "该校不要求提交英语成绩（核对 {date}）。",
  eng_kind_not_req_strong: "该校不要求提交英语成绩，但强烈建议提交。没有官方最低分数（核对 {date}）。",
  eng_kind_not_req_typical: "该校不要求提交英语成绩。成功申请者通常达到 {scores}（核对 {date}）。",
  eng_kind_rec_opt_middle: "该校不要求提交英语成绩。录取者中间 50% 范围为 {scores}（核对 {date}）。",
  eng_kind_comp_only: "该校只能用 English Composition I·II 等同课程满足英语条件，考试分数不能替代（核对 {date}）。",
  eng_kind_req_unverified: "该校需要提交英语成绩，但最低分数需要官方确认（核对 {date}）。",
  eng_kind_unverified: "该校英语要求需要官方确认，因此不列出最低分数。",
  reason_eng_rec_below_info: "你的成绩（{score}）低于建议水平（{min}），但该校不要求提交成绩，仅供参考。",
  eng_next_rec_req: "下一步：没有官方最低分数。越接近建议水平越有利，有余力时可以提高成绩。",
  eng_next_rec_opt: "下一步：这不是必需项。有余力时提高成绩只会让参考材料更好。",
  wi_eng_title: "英语条件正在限制等级",
  wi_eng_body: "即使调整下面的选项，在英语条件确定之前，等级也无法再提高。",
  sum_title: "一眼看清",
  sum_grade: "准备等级",
  sum_courses: "值得补充的课程",
  sum_courses_none: "目前没有特别需要补充的建议/高阶课程。",
  sum_courses_official: "来自该校官方建议清单。",
  sum_courses_suggested: "这是专业准备的一般建议，不是该校官方清单。",
  sum_ec: "值得做的活动",
  sum_ec_none: "该校不太看重活动，课程和 GPA 优先。",
  sum_essay: "文书重要程度",
  sum_essay_high: "该校很看重文书，请尽早准备主题和初稿。",
  sum_essay_mid: "该校对文书有一定权重，请与课程、GPA 一起准备。",
  sum_essay_low: "该校文书权重较低，课程和 GPA 优先。",
  sum_essay_none: "该校几乎不看文书。",
  sum_boost: "提升竞争力的顺序",
  boost_upper: "补齐建议/高阶课程",
  boost_none: "现在最重要的是完成计划课程并保持成绩。",
  comp_ec_entered: "已输入活动信息，深度会反映在上方摘要和等级理由中。",
  comp_essay_entered: "已输入文书准备状态，权重见上方摘要。",
  comp_not_entered: "尚未输入。输入后等级依据会更清楚。",
  rec_title: "可一起申请的学校",
  rec_sub: "目标学校诊断是主要结果。下面只选同一专业方向中已有核实专业的学校，等级按你输入的情况计算。",
  rec_tier_stable: "稳妥", rec_tier_match: "适中", rec_tier_reach: "冲刺",
  rec_grade: "准备等级 {grade}",
  rec_gpa_range: "你的 GPA {mine} · 录取中间范围 {range}",
  rec_gpa_min: "最低 GPA 标准 {min}（录取范围未公布）",
  rec_gpa_none: "录取 GPA 范围/最低标准未公布",
  rec_req_done: "必修课 {done}/{total} 已满足 · {missing} 门未修",
  rec_unknowns: "{n} 项未确认",
  rec_english_ok: "英语条件已确认",
  rec_english_unknown: "英语条件未确认",
  rec_english_fail: "英语成绩低于该校最低标准",
  rec_english_na: "不要求提交英语成绩",
  rec_few: "有核实专业的可比学校只有 {n} 所，因此只展示这些。未核实学校不纳入，也不编造等级。",
  rec_none: "未找到同一专业方向中有核实专业的可比学校。未核实学校不会被推荐并编造等级。"
});


/* 2026-12-28: home features + admission-term (spring) warnings */
Object.assign(I18N.ko, {
  home_feat_title: "진단하면 이런 걸 볼 수 있어요",
  home_feat_diag_t: "희망 학교 진단", home_feat_diag_d: "빠진 필수 과목과 준비 등급",
  home_feat_plan_t: "결과 행동 계획", home_feat_plan_d: "요약, 가장 큰 리스크, 학기 체크리스트",
  home_feat_roadmap_t: "학기 로드맵", home_feat_roadmap_d: "빠진 과목을 학기별로 배치",
  home_feat_whatif_t: "가상 시나리오", home_feat_whatif_d: "바꾸면 등급이 어떻게 달라지는지 미리보기",
  home_feat_rec_t: "함께 지원해볼 학교", home_feat_rec_d: "안정·적정·소신으로 나눈 학교",
  home_feat_explore_t: "학교·전공 탐색", home_feat_explore_d: "학교별 전공과 확인 상태",
  term_spring_closed_t: "이 학교는 봄학기 편입을 받지 않아요",
  term_spring_closed_b: "희망 학기를 2028 봄으로 골랐지만, 이 학교는 가을 학기만 모집해요. {fall} 지원을 기준으로 계획을 다시 잡으세요.{deadline}",
  term_spring_limited_t: "이 학교 봄학기 모집은 일부 학과·전공만 열려요",
  term_spring_limited_b: "봄학기 지원 가능 여부는 전공마다 달라요. 학교 공식 페이지에서 목표 전공이 봄 모집 대상인지 확인하세요.",
  term_spring_unverified_t: "이 학교 봄학기 모집 여부는 공식 확인이 필요해요",
  term_spring_unverified_b: "입학 학기와 마감 정보가 아직 공식 자료로 확인되지 않아 단정하지 않아요. 학교 공식 페이지에서 확인하세요.",
  term_fall_deadline: " 가을 마감: {deadline}.",
  term_alt_fall: "2028 가을",
  roadmap_full_btn: "학기 로드맵 전체 보기"
});
Object.assign(I18N.en, {
  home_feat_title: "What you get from the check",
  home_feat_diag_t: "Target-school check", home_feat_diag_d: "Missing required courses and your readiness grade",
  home_feat_plan_t: "Action plan", home_feat_plan_d: "Summary, biggest risks, term checklist",
  home_feat_roadmap_t: "Term roadmap", home_feat_roadmap_d: "Missing courses placed term by term",
  home_feat_whatif_t: "What-if scenario", home_feat_whatif_d: "Preview how changes move your grade",
  home_feat_rec_t: "Schools to apply to alongside", home_feat_rec_d: "Safety / match / reach schools",
  home_feat_explore_t: "Explore schools and majors", home_feat_explore_d: "Majors and check status by school",
  term_spring_closed_t: "This school does not admit spring transfers",
  term_spring_closed_b: "You picked spring 2028, but this school admits for fall only. Plan around applying for {fall} instead.{deadline}",
  term_spring_limited_t: "Spring admission here is limited to some colleges or majors",
  term_spring_limited_b: "Whether spring entry is open depends on the major. Check the school's official page for your target major.",
  term_spring_unverified_t: "Spring admission here needs an official check",
  term_spring_unverified_b: "Entry terms and deadlines are not verified yet, so we do not state them. Check the school's official page.",
  term_fall_deadline: " Fall deadline: {deadline}.",
  term_alt_fall: "fall 2028",
  roadmap_full_btn: "See the full term roadmap"
});
Object.assign(I18N.zh, {
  home_feat_title: "诊断后可以看到这些",
  home_feat_diag_t: "目标学校诊断", home_feat_diag_d: "缺少的必修课和准备等级",
  home_feat_plan_t: "行动计划", home_feat_plan_d: "摘要、最大风险、学期清单",
  home_feat_roadmap_t: "学期路线图", home_feat_roadmap_d: "缺少课程按学期安排",
  home_feat_whatif_t: "假设情景", home_feat_whatif_d: "预览改变后等级如何变化",
  home_feat_rec_t: "可一起申请的学校", home_feat_rec_d: "按稳妥/适中/冲刺分组的学校",
  home_feat_explore_t: "学校·专业探索", home_feat_explore_d: "各学校专业与核实状态",
  term_spring_closed_t: "该校不招春季转学生",
  term_spring_closed_b: "你选了 2028 春季，但该校只招秋季。请改按 {fall} 申请重新规划。{deadline}",
  term_spring_limited_t: "该校春季招生只开放部分学院或专业",
  term_spring_limited_b: "能否春季入学因专业而异，请在学校官方页面确认目标专业是否开放春季招生。",
  term_spring_unverified_t: "该校春季招生情况需要官方确认",
  term_spring_unverified_b: "入学学期与截止信息尚未核实，因此不作断言。请查看学校官方页面。",
  term_fall_deadline: " 秋季截止：{deadline}。",
  term_alt_fall: "2028 秋季",
  roadmap_full_btn: "查看完整学期路线图"
});


/* 2026-12-28 free/paid boundary design (no payment activation).
   Free = trust-building judgment, complete on its own. Paid (in
   preparation) = execution organization convenience, never hiding
   the basic judgment behind a lock. Waitlist only until legal
   confirmation; no price is presented as final. */
Object.assign(I18N.ko, {
  boundary_free_t: "지금 무료로 볼 수 있어요",
  boundary_paid_t: "준비 중인 유료 기능",
  boundary_paid_d: "실행을 대신 정리해주는 편의 기능이에요. 기본 판정을 잠가서 숨기는 방식이 아니에요. 지금은 결제 없이 출시 알림만 신청할 수 있어요.",
  free_b1: "준비 등급과 이유", free_b2: "영어 조건 확인 (학교별 최소·권장·비필수 구분)",
  free_b3: "빠진 필수 과목", free_b4: "함께 지원해볼 학교 3곳 요약",
  free_b5: "한눈 행동 계획 요약 (리스크·체크리스트)",
  paid_b1: "전체 학기 로드맵 상세 정리", paid_b2: "여러 학교 나란히 비교",
  paid_b3: "활동·에세이 실행 계획 상세", paid_b4: "가상 시나리오 전체 비교",
  paid_b5: "체크리스트·학부모 리포트", paid_b6: "마감·요건 변경 알림",
  paid_prep_badge: "준비 중 · 지금은 결제 없음",
  pass_title: "무료 결과는 그대로, 실행 정리는 준비 중이에요.",
  pass_body: "등급·영어 조건·빠진 과목·추천 학교·행동 계획 요약은 무료로 완결돼요. 전체 로드맵 상세, 여러 학교 비교, 활동·에세이 실행 계획, 마감·변경 알림은 준비 중인 유료 기능으로 설계하고 있어요.",
  pass_cta: "출시 알림 신청하기"
});
Object.assign(I18N.en, {
  boundary_free_t: "Free now",
  boundary_paid_t: "Paid features in preparation",
  boundary_paid_d: "Convenience that organizes execution for you — not a lock hiding the basic judgment. For now you can only join the launch list; no payment is taken.",
  free_b1: "Readiness grade and reasons", free_b2: "English requirement check (minimum / recommended / not required, by school)",
  free_b3: "Missing required courses", free_b4: "Three schools to apply to alongside, summarized",
  free_b5: "At-a-glance action plan (risks and checklist)",
  paid_b1: "Full term-by-term roadmap, organized in detail", paid_b2: "Side-by-side comparison of several schools",
  paid_b3: "Detailed activity and essay execution plan", paid_b4: "Full what-if scenario comparison",
  paid_b5: "Checklist and parent report", paid_b6: "Deadline and requirement-change alerts",
  paid_prep_badge: "In preparation · no payment now",
  pass_title: "The free result stands on its own. Execution help is in preparation.",
  pass_body: "Grade, English requirement, missing courses, school recommendations and the action-plan summary are complete for free. Detailed roadmaps, multi-school comparison, activity/essay execution plans and change alerts are being designed as paid features.",
  pass_cta: "Join the launch list"
});
Object.assign(I18N.zh, {
  boundary_free_t: "现在可免费查看",
  boundary_paid_t: "准备中的付费功能",
  boundary_paid_d: "这是帮你整理执行步骤的便利功能，不会把基本判断锁起来。现在只能申请上线通知，不收取任何付款。",
  free_b1: "准备等级与理由", free_b2: "英语条件确认（按学校区分最低/建议/不要求）",
  free_b3: "缺少的必修课", free_b4: "可一起申请的 3 所学校摘要",
  free_b5: "一眼行动计划摘要（风险·清单）",
  paid_b1: "完整学期路线图详细整理", paid_b2: "多所学校并排对比",
  paid_b3: "活动·文书执行计划详情", paid_b4: "假设情景完整对比",
  paid_b5: "清单·家长报告", paid_b6: "截止·要求变更提醒",
  paid_prep_badge: "准备中 · 现在不付款",
  pass_title: "免费结果本身完整，执行整理功能准备中。",
  pass_body: "等级、英语条件、缺少课程、推荐学校和行动计划摘要都可免费完整查看。详细路线图、多校对比、活动/文书执行计划和变更提醒正在设计为付费功能。",
  pass_cta: "申请上线通知"
});


/* 2026-12-28 confirmed boundary: verdict free; paid = weakness
   feedback + consulting-style execution plan (preview only). */
Object.assign(I18N.ko, {
  boundary_paid_d: "부족한 점을 짚고 해야 할 일을 정리해주는 실행 계획이에요. 기본 판정을 잠가서 숨기는 방식이 아니에요. 지금은 결제 없이 출시 알림만 신청할 수 있어요.",
  paid_b1: "부족한 점 피드백 (무엇이 등급을 막는지)",
  paid_b2: "남은 학기 어떤 과목을 들을지 학기별 계획",
  paid_b3: "최종 GPA를 몇까지 올려야 하는지 계산",
  paid_b4: "전공별 어떤 활동을 할지 실행 계획",
  paid_b5: "영어 점수 준비 목표 (학교별 요건·면제 구분)",
  paid_b6: "하면 등급·경쟁력이 어디까지 오르는지 가상 시나리오 연결",
  exec_title: "실행 계획 미리보기 (준비 중)",
  exec_sub: "유료로 준비 중인 컨설팅형 실행 계획에 들어갈 내용이에요. 아래는 지금 입력 기준 샘플이고, 전체 계획은 출시 알림으로 안내해요.",
  exec_courses: "학기별 과목",
  exec_courses_sample: "첫 학기 제안: {list}. 남은 학기 전체 배치는 실행 계획에서 정리해요.",
  exec_courses_none: "빠진 필수 과목은 없어요. 권장·상위 과목 배치는 실행 계획에서 정리해요.",
  exec_gpa: "최종 GPA 목표",
  exec_gpa_calc: "지금 GPA {mine}, 이수 {done}학점 + 남은 {remain}학점 가정으로 계산했어요. 최종 GPA {target}까지 올리려면 남은 학기 평균 {need}가 필요해요.",
  exec_gpa_maintain: "지금 GPA {mine}로 목표 구간({target} 이상)에 이미 닿아 있어요. 남은 학기 성적을 지키는 것이 목표예요. (이수 {done}학점 + 남은 {remain}학점 가정)",
  exec_gpa_max: "지금 GPA {mine}, 이수 {done}학점 + 남은 {remain}학점 가정에서는 남은 학기를 모두 4.0으로 받아도 최종 GPA는 {max}까지예요. 목표 구간({target})에는 닿기 어려워 과목·활동 보완이 함께 필요해요.",
  exec_gpa_no_target: "이 학교는 합격자 GPA 범위와 최소 기준을 공식 공개하지 않아 숫자 목표를 만들지 않아요. 실행 계획에서는 과목·활동 보완 중심으로 정리해요.",
  exec_gpa_no_input: "GPA를 입력하면 최종 GPA 목표를 계산해 보여드려요. 정확한 GPA와 이수 학점이 있으면 계산이 또렷해져요.",
  exec_ec: "활동 실행",
  exec_english: "영어 준비",
  exec_sat: "SAT/ACT 준비",
  exec_sat_required: "이 학교는 편입에도 SAT/ACT 제출이 필요해요 (학교 공식 자료 대조 {date}). 공식 최소 점수는 확인되지 않아 목표 점수는 만들지 않아요. 학교 공식 페이지에서 확인하세요.",
  exec_whatif: "하면 어디까지 오를까요",
  exec_whatif_body: "위 계획을 실행하면 등급과 경쟁력이 어떻게 달라지는지 가상 시나리오로 미리 볼 수 있어요. 합격 보장이나 확률은 아니에요.",
  exec_cta: "실행 계획 출시 알림 신청하기",
  pass_title: "판정은 무료로 완결, 실행 계획은 준비 중이에요.",
  pass_body: "등급·영어 조건·빠진 과목·추천 학교·한눈 요약은 무료로 볼 수 있어요. 부족한 점 피드백과 학기별 과목·GPA 목표·활동·영어 준비를 정리한 실행 계획은 유료로 준비 중이에요."
});
Object.assign(I18N.en, {
  boundary_paid_d: "An execution plan that names your weak points and what to do about them — not a lock hiding the basic judgment. For now you can only join the launch list; no payment is taken.",
  paid_b1: "Weak-point feedback (what is holding the grade down)",
  paid_b2: "Term-by-term plan for courses to add",
  paid_b3: "Final GPA target calculation",
  paid_b4: "Major-specific activity execution plan",
  paid_b5: "English score preparation target (by school requirement and waiver)",
  paid_b6: "What-if link showing how far grade and competitiveness could rise",
  exec_title: "Execution plan preview (in preparation)",
  exec_sub: "This is what the paid consulting-style execution plan will contain. Below is a sample from your current inputs; the full plan will be announced through the launch list.",
  exec_courses: "Courses by term",
  exec_courses_sample: "First-term suggestion: {list}. The full remaining-term placement is organized in the execution plan.",
  exec_courses_none: "No required courses are missing. Recommended / upper course placement is organized in the execution plan.",
  exec_gpa: "Final GPA target",
  exec_gpa_calc: "Calculated from your GPA {mine}, {done} credits done plus {remain} credits remaining. To finish at {target}, you need a {need} average over the remaining terms.",
  exec_gpa_maintain: "Your GPA {mine} already reaches the target zone ({target} or above). Protecting your grades is the goal. (Assumes {done} credits done plus {remain} remaining.)",
  exec_gpa_max: "With GPA {mine}, {done} credits done plus {remain} remaining, even straight 4.0 terms finish at {max}. The target zone ({target}) is out of reach on GPA alone, so course and activity work matters too.",
  exec_gpa_no_target: "This school does not officially publish an admitted GPA range or minimum, so we do not invent a numeric target. The plan focuses on course and activity gaps instead.",
  exec_gpa_no_input: "Enter your GPA to see a final-GPA target calculation. An exact GPA and completed credits make it precise.",
  exec_ec: "Activity execution",
  exec_english: "English preparation",
  exec_sat: "SAT/ACT preparation",
  exec_sat_required: "This school requires SAT/ACT scores for transfer applicants too (checked against official school sources {date}). No official minimum is confirmed, so we do not set a target score. Check the school's official page.",
  exec_whatif: "How far could this lift you?",
  exec_whatif_body: "Preview how the grade and competitiveness change if you follow the plan, in the what-if scenario. It is not an admission guarantee or probability.",
  exec_cta: "Join the execution-plan launch list",
  pass_title: "The verdict is complete for free. The execution plan is in preparation.",
  pass_body: "Grade, English requirement, missing courses, school recommendations and the at-a-glance summary are free. Weak-point feedback plus term courses, GPA target, activities and English preparation are being prepared as a paid execution plan."
});
Object.assign(I18N.zh, {
  boundary_paid_d: "这是指出不足并整理该做什么的执行计划，不会把基本判断锁起来。现在只能申请上线通知，不收取任何付款。",
  paid_b1: "不足反馈（什么在限制等级）",
  paid_b2: "剩余学期修哪些课程的分学期计划",
  paid_b3: "最终 GPA 需要提升到多少的计算",
  paid_b4: "按专业规划活动执行",
  paid_b5: "英语成绩准备目标（按学校要求·豁免区分）",
  paid_b6: "假设情景连接：做了能把等级·竞争力提升到哪里",
  exec_title: "执行计划预览（准备中）",
  exec_sub: "这是准备中的付费咨询型执行计划内容。下面是按你当前输入的样本，完整计划会通过上线通知告知。",
  exec_courses: "分学期课程",
  exec_courses_sample: "第一学期建议：{list}。剩余学期完整安排会在执行计划中整理。",
  exec_courses_none: "没有缺少的必修课。建议/高阶课程安排会在执行计划中整理。",
  exec_gpa: "最终 GPA 目标",
  exec_gpa_calc: "按你的 GPA {mine}、已修 {done} 学分加剩余 {remain} 学分计算。要最终达到 {target}，剩余学期平均需要 {need}。",
  exec_gpa_maintain: "你的 GPA {mine} 已达到目标区间（{target} 以上），目标是保持剩余学期成绩。（假设已修 {done} 学分加剩余 {remain} 学分）",
  exec_gpa_max: "按 GPA {mine}、已修 {done} 学分加剩余 {remain} 学分，即使剩余学期全是 4.0，最终 GPA 也只能到 {max}。仅靠 GPA 难以达到目标区间（{target}），需要同时补强课程与活动。",
  exec_gpa_no_target: "该校未官方公布录取 GPA 范围和最低标准，因此不编造数字目标。执行计划会以课程·活动补强为主。",
  exec_gpa_no_input: "输入 GPA 后会计算最终 GPA 目标。确切 GPA 和已修学分会让计算更清楚。",
  exec_ec: "活动执行",
  exec_english: "英语准备",
  exec_sat: "SAT/ACT 准备",
  exec_sat_required: "该校转学也需要提交 SAT/ACT（与学校官方资料核对 {date}）。官方最低分数尚未确认，因此不设定目标分数。请查看学校官方页面。",
  exec_whatif: "做了能提升到哪里",
  exec_whatif_body: "可以在假设情景中预览执行计划后等级和竞争力如何变化。这不是录取保证或概率。",
  exec_cta: "申请执行计划上线通知",
  pass_title: "判断免费完整，执行计划准备中。",
  pass_body: "等级、英语条件、缺少课程、推荐学校和一眼摘要都可免费查看。不足反馈以及分学期课程·GPA 目标·活动·英语准备的执行计划正在准备为付费功能。"
});


Object.assign(I18N.ko, {
  exec_locked_title: "유료 컨설팅 영역이에요",
  exec_locked_body: "지금은 피드백을 받는 기간이라 무료로 열어볼 수 있어요. 학기별 과목, GPA 목표, 활동 실행, 영어·SAT/ACT 준비, 등급 상승 시나리오가 들어 있어요.",
  exec_unlock_btn: "무료로 열어보기",
  exec_unlocked_note: "피드백 기간이라 무료로 열려 있어요. 새로고침하면 다시 잠겨요."
});
Object.assign(I18N.en, {
  exec_locked_title: "This is the paid consulting area",
  exec_locked_body: "While we collect feedback, you can open it for free. It covers term-by-term courses, GPA target, activity execution, English and SAT/ACT preparation, and grade-lift scenarios.",
  exec_unlock_btn: "Open for free",
  exec_unlocked_note: "Open for free during the feedback period. It locks again on refresh."
});
Object.assign(I18N.zh, {
  exec_locked_title: "这是付费咨询区域",
  exec_locked_body: "现在是收集反馈的期间，可以免费打开。里面有分学期课程、GPA 目标、活动执行、英语·SAT/ACT 准备和等级提升情景。",
  exec_unlock_btn: "免费打开查看",
  exec_unlocked_note: "反馈期间免费打开。刷新后会重新锁定。"
});


Object.assign(I18N.ko, {
  major_count_line: "이 학교 전공 {total}개 중 {verified}개 검증 완료 ({pct}%)",
  major_sec_verified: "검증된 전공",
  major_sec_unverified: "공식 확인이 필요한 전공",
  major_unverified_guide: "아래 전공은 아직 공식 자료와 대조하지 않았어요. 검증은 수요가 높은 전공부터 차례로 진행하고 있어요. 비슷한 검증 전공은 위에서 볼 수 있고, 학교 공식 페이지에서 직접 확인할 수도 있어요.",
  major_request_verify: "이 학교 전공 검증 요청하기",
  major_none_verified: "이 학교는 아직 검증된 전공이 없어요. 아래 전공은 공식 확인이 필요해요."
});
Object.assign(I18N.en, {
  major_count_line: "{verified} of {total} majors at this school verified ({pct}%)",
  major_sec_verified: "Verified majors",
  major_sec_unverified: "Majors needing official check",
  major_unverified_guide: "The majors below have not been checked against official sources yet. Verification proceeds in demand order. Similar verified majors are above, and you can also check the school's official page directly.",
  major_request_verify: "Request verification for this school's majors",
  major_none_verified: "No verified majors at this school yet. The majors below need an official check."
});
Object.assign(I18N.zh, {
  major_count_line: "该校 {total} 个专业中已核实 {verified} 个（{pct}%）",
  major_sec_verified: "已核实专业",
  major_sec_unverified: "需要官方确认的专业",
  major_unverified_guide: "以下专业尚未与官方资料核对。核实按需求高的专业顺序推进。相似的已核实专业在上方，也可以直接查看学校官方页面。",
  major_request_verify: "请求核实该校专业",
  major_none_verified: "该校尚无已核实专业。以下专业需要官方确认。"
});

Object.assign(I18N.ko, { home_h1: "나한테 맞는<br><em>편입 학교</em>를 찾아드려요." });
Object.assign(I18N.en, { home_h1: "Find transfer schools<br>that <em>fit you</em>." });
Object.assign(I18N.zh, { home_h1: "找到适合你的<br><em>转学学校</em>。" });
/* 2026-12-27 school-first home: main flow is the target-school diagnosis;
   profile/portfolio recommendation stays as the secondary entry. */
Object.assign(I18N.ko, {
  home_undecided_link: "학교를 아직 못 정했어요",
  how1_t: "목표 대학·전공 선택", how1_d: "학교를 고르면 그 학교 전공만 나와요. 검증 상태도 함께 표시돼요.",
  how2_t: "스펙·들은 과목 입력", how2_d: "GPA와 들은 과목을 입력하면 목표 전공 요건과 대조해요. 들은 과목은 관련된 것만 추려서 보여드려요.",
  how3_t: "등급·근거·빠진 과목 확인", how3_d: "준비 등급과 그 근거, 빠진 필수·권장 과목을 나눠 보여주고, 공식 출처 링크와 검증 날짜를 함께 제공해요."
});
Object.assign(I18N.en, {
  home_undecided_link: "I haven't picked a school yet",
  how1_t: "Pick a target school and major", how1_d: "Choosing a school shows only that school's majors, with each major's verification status.",
  how2_t: "Enter your profile and courses", how2_d: "Add your GPA and the courses you've taken, and we check them against your target major's requirements.",
  how3_t: "See your grade, evidence, and gaps", how3_d: "Your readiness grade with the evidence behind it, plus missing required and recommended courses, with official source links and verification dates."
});
Object.assign(I18N.zh, {
  home_undecided_link: "还没决定目标学校",
  how1_t: "选择目标大学·专业", how1_d: "选择学校后只显示该校的专业，并同时显示核实状态。",
  how2_t: "输入成绩与已修课程", how2_d: "填写GPA和已修课程，与目标专业要求逐项核对。",
  how3_t: "查看等级、依据与缺少的课程", how3_d: "准备等级及其依据、缺少的必修与推荐课程分开显示，并附官方来源链接与核实日期。"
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
  "uc-san-diego-mechanical-aerospace-engineering-aerospace-engi-5f5111a8": {"requiredCourses":["MATH 18 - Linear Algebra","MATH 20A - Calculus I for Science and Engineering","MATH 20B - Calculus II for Science and Engineering","MATH 20C - Calculus and Analytic Geometry for Science and Engineering","MATH 20D - Introduction to Differential Equations","CHEM 6A - General Chemistry I","PHYS 2A - Physics: Mechanics","PHYS 2B - Physics: Electricity and Magnetism","PHYS 2C - Physics: Fluids, Waves, Thermodynamics, and Optics","PHYS 2CL - Physics Laboratory: Electricity and Magnetism"],"recommendedCourses":["MAE 8 - MATLAB Programming for Engineering Analysis"],"source":"https://admissions.ucsd.edu/transfer/transfer-major-preparation.html"},
  "uc-san-diego-mechanical-aerospace-engineering-mechanical-eng-2638f5fd": {"requiredCourses":["MATH 18 - Linear Algebra","MATH 20A - Calculus I for Science and Engineering","MATH 20B - Calculus II for Science and Engineering","MATH 20C - Calculus and Analytic Geometry for Science and Engineering","MATH 20D - Introduction to Differential Equations","CHEM 6A - General Chemistry I","PHYS 2A - Physics: Mechanics","PHYS 2B - Physics: Electricity and Magnetism","PHYS 2C - Physics: Fluids, Waves, Thermodynamics, and Optics"],"recommendedCourses":["MAE 8 - MATLAB Programming for Engineering Analysis","MAE 20 - Elements of Materials Science","MAE 40 - Linear Circuits"],"source":"https://admissions.ucsd.edu/transfer/transfer-major-preparation.html"},
  "uc-san-diego-bioengineering-bioengineering-8f825fea": {"requiredCourses":["MATH 20A - Calculus I for Science and Engineering","MATH 20B - Calculus II for Science and Engineering","MATH 20C - Calculus and Analytic Geometry for Science and Engineering","MATH 20D - Introduction to Differential Equations","CHEM 6A - General Chemistry I","CHEM 6B - General Chemistry II","PHYS 2A - Physics: Mechanics","PHYS 2B - Physics: Electricity and Magnetism","PHYS 2BL - Physics Laboratory: Mechanics","PHYS 2CL - Physics Laboratory: Electricity and Magnetism"],"recommendedCourses":["BILD 1 - The Cell","MAE 8 - MATLAB Programming for Engineering Analysis","MATH 18 - Linear Algebra","MATH 20E - Vector Calculus","PHYS 2C - Physics: Fluids, Waves, Thermodynamics, and Optics","CHEM 7L - General Chemistry Laboratory"],"source":"https://admissions.ucsd.edu/transfer/transfer-major-preparation.html"},
  "uc-san-diego-chemical-nanoengineering-chemical-engineering-9da2aabe": {"requiredCourses":["CHEM 6A - General Chemistry I","CHEM 6B - General Chemistry II","CHEM 6C - General Chemistry III","MATH 18 - Linear Algebra","MATH 20A - Calculus I for Science and Engineering","MATH 20B - Calculus II for Science and Engineering","MATH 20C - Calculus and Analytic Geometry for Science and Engineering","MATH 20D - Introduction to Differential Equations","PHYS 2A - Physics: Mechanics","PHYS 2B - Physics: Electricity and Magnetism","PHYS 2C - Physics: Fluids, Waves, Thermodynamics, and Optics","PHYS 2CL - Physics Laboratory: Electricity and Magnetism"],"recommendedCourses":[],"source":"https://admissions.ucsd.edu/transfer/transfer-major-preparation.html"},
  "uc-san-diego-bc540bcb-chemical-engineering-genuine": {"requiredCourses":["CHEM 6A - General Chemistry I","CHEM 6B - General Chemistry II","CHEM 6C - General Chemistry III","MATH 18 - Linear Algebra","MATH 20A - Calculus I for Science and Engineering","MATH 20B - Calculus II for Science and Engineering","MATH 20C - Calculus and Analytic Geometry for Science and Engineering","MATH 20D - Introduction to Differential Equations","PHYS 2A - Physics: Mechanics","PHYS 2B - Physics: Electricity and Magnetism","PHYS 2C - Physics: Fluids, Waves, Thermodynamics, and Optics","PHYS 2CL - Physics Laboratory: Electricity and Magnetism"],"recommendedCourses":[],"source":"https://admissions.ucsd.edu/transfer/transfer-major-preparation.html"},
  "uc-san-diego-electrical-computer-engineering-computer-engine-e098993b": {"requiredCourses":["MATH 18 - Linear Algebra","MATH 20A - Calculus I for Science and Engineering","MATH 20B - Calculus II for Science and Engineering","MATH 20C - Calculus and Analytic Geometry for Science and Engineering","MATH 20D - Introduction to Differential Equations","PHYS 2A - Physics: Mechanics","PHYS 2B - Physics: Electricity and Magnetism","PHYS 2C - Physics: Fluids, Waves, Thermodynamics, and Optics","CSE 11 - Introduction to Programming and Computational Problem-Solving: Accelerated Pace","CSE 12 - Basic Data Structures and Object-Oriented Design"],"recommendedCourses":["CSE 30 - Computer Organization and Systems Programming"],"source":"https://admissions.ucsd.edu/transfer/transfer-major-preparation.html"},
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
  "georgia-tech-nuclear-radiological-engineering-84f0c1cf": {"requiredCourses":["Minimum transfer GPA 3.3 (College of Engineering); all required courses C or better, completed by the course-requirement deadline; minimum 30 semester hours","English Composition I (ENGL 1101)","English Composition II (ENGL 1102)","Calculus I (MATH 1551)","Calculus II (MATH 1552)","General Chemistry I with Lab (CHEM 1211K or CHEM 1310)","Physics I with Lab (PHYS 2211)"],"recommendedCourses":[],"source":"https://admission.gatech.edu/transfer/course-requirements-major"},
  // Georgia Tech Mathematics (B.S., College of Sciences), checked
  // 2026-12-25 against the official transfer course-requirements-by-major
  // table. The raw-data entry was misnamed "Applied Mathematics" (that is
  // a concentration of the Mathematics B.S., not a separate major); it is
  // renamed to Mathematics via MAJOR_DISPLAY_FIXES below.
  "georgia-tech-776cb90e-applied-mathematics-genuine": {"requiredCourses":["Minimum transfer GPA 3.0 (College of Sciences); all required courses C or better, completed by the course-requirement deadline; minimum 30 semester hours","English Composition I (ENGL 1101)","English Composition II (ENGL 1102)","Calculus I (MATH 1551)","Calculus II (MATH 1552)","Physics I with Lab (PHYS 2211)","Lab Science Elective with Lab (biology, chemistry, calculus-based physics, earth & atmospheric sciences, or environmental sciences; min. 4 semester hours)"],"recommendedCourses":[],"source":"https://admission.gatech.edu/transfer/course-requirements-major"},
  // University of Michigan (checked 2026-12-25). College of Engineering
  // majors share the official CoE transfer prerequisites; Ross BBA and
  // School of Information BSI have their own official transfer lists.
  // LSA majors have no official transfer prerequisite list (declaration
  // requirements only), so they stay unverified rather than being
  // marked verified with an empty course list.
  "university-of-michigan-computer-science-coe-2c16a5ea": {"requiredCourses":["Competitive applicants have GPA 3.0 or higher; each prerequisite C or better (College of Engineering)","Calculus I (MATH 115 equivalent)","Calculus II (MATH 116 equivalent)","Calculus-based Physics I with Lab (PHYSICS 140 + 141 equivalent)","General Chemistry with Labs (CHEM 130 + 125/126, or CHEM 210 + 211 equivalent)","Computing (ENGR 101, C++ preferred, or EECS 183 equivalent)","English Composition (ENGLISH 125 equivalent)"],"recommendedCourses":[],"source":"https://www.engin.umich.edu/admissions/undergraduate-admissions/transfer-admissions/"},
  "university-of-michigan-computer-engineering-a66fb383": {"requiredCourses":["Competitive applicants have GPA 3.0 or higher; each prerequisite C or better (College of Engineering)","Calculus I (MATH 115 equivalent)","Calculus II (MATH 116 equivalent)","Calculus-based Physics I with Lab (PHYSICS 140 + 141 equivalent)","General Chemistry with Labs (CHEM 130 + 125/126, or CHEM 210 + 211 equivalent)","Computing (ENGR 101, C++ preferred, or EECS 183 equivalent)","English Composition (ENGLISH 125 equivalent)"],"recommendedCourses":[],"source":"https://www.engin.umich.edu/admissions/undergraduate-admissions/transfer-admissions/"},
  "university-of-michigan-electrical-engineering-e2dba27a": {"requiredCourses":["Competitive applicants have GPA 3.0 or higher; each prerequisite C or better (College of Engineering)","Calculus I (MATH 115 equivalent)","Calculus II (MATH 116 equivalent)","Calculus-based Physics I with Lab (PHYSICS 140 + 141 equivalent)","General Chemistry with Labs (CHEM 130 + 125/126, or CHEM 210 + 211 equivalent)","Computing (ENGR 101, C++ preferred, or EECS 183 equivalent)","English Composition (ENGLISH 125 equivalent)"],"recommendedCourses":[],"source":"https://www.engin.umich.edu/admissions/undergraduate-admissions/transfer-admissions/"},
  "university-of-michigan-mechanical-engineering-45e972af": {"requiredCourses":["Competitive applicants have GPA 3.0 or higher; each prerequisite C or better (College of Engineering)","Calculus I (MATH 115 equivalent)","Calculus II (MATH 116 equivalent)","Calculus-based Physics I with Lab (PHYSICS 140 + 141 equivalent)","General Chemistry with Labs (CHEM 130 + 125/126, or CHEM 210 + 211 equivalent)","Computing (ENGR 101, C++ preferred, or EECS 183 equivalent)","English Composition (ENGLISH 125 equivalent)"],"recommendedCourses":[],"source":"https://www.engin.umich.edu/admissions/undergraduate-admissions/transfer-admissions/"},
  "university-of-michigan-biomedical-engineering-eb5d5d25": {"requiredCourses":["Competitive applicants have GPA 3.0 or higher; each prerequisite C or better (College of Engineering)","Calculus I (MATH 115 equivalent)","Calculus II (MATH 116 equivalent)","Calculus-based Physics I with Lab (PHYSICS 140 + 141 equivalent)","General Chemistry with Labs (CHEM 130 + 125/126, or CHEM 210 + 211 equivalent)","Computing (ENGR 101, C++ preferred, or EECS 183 equivalent)","English Composition (ENGLISH 125 equivalent)"],"recommendedCourses":[],"source":"https://www.engin.umich.edu/admissions/undergraduate-admissions/transfer-admissions/"},
  "university-of-michigan-chemical-engineering-8970fd1b": {"requiredCourses":["Competitive applicants have GPA 3.0 or higher; each prerequisite C or better (College of Engineering)","Calculus I (MATH 115 equivalent)","Calculus II (MATH 116 equivalent)","Calculus-based Physics I with Lab (PHYSICS 140 + 141 equivalent)","General Chemistry with Labs (CHEM 130 + 125/126, or CHEM 210 + 211 equivalent)","Computing (ENGR 101, C++ preferred, or EECS 183 equivalent)","English Composition (ENGLISH 125 equivalent)"],"recommendedCourses":[],"source":"https://www.engin.umich.edu/admissions/undergraduate-admissions/transfer-admissions/"},
  "university-of-michigan-civil-engineering-f9b61134": {"requiredCourses":["Competitive applicants have GPA 3.0 or higher; each prerequisite C or better (College of Engineering)","Calculus I (MATH 115 equivalent)","Calculus II (MATH 116 equivalent)","Calculus-based Physics I with Lab (PHYSICS 140 + 141 equivalent)","General Chemistry with Labs (CHEM 130 + 125/126, or CHEM 210 + 211 equivalent)","Computing (ENGR 101, C++ preferred, or EECS 183 equivalent)","English Composition (ENGLISH 125 equivalent)"],"recommendedCourses":[],"source":"https://www.engin.umich.edu/admissions/undergraduate-admissions/transfer-admissions/"},
  "university-of-michigan-aerospace-engineering-719ceea1": {"requiredCourses":["Competitive applicants have GPA 3.0 or higher; each prerequisite C or better (College of Engineering)","Calculus I (MATH 115 equivalent)","Calculus II (MATH 116 equivalent)","Calculus-based Physics I with Lab (PHYSICS 140 + 141 equivalent)","General Chemistry with Labs (CHEM 130 + 125/126, or CHEM 210 + 211 equivalent)","Computing (ENGR 101, C++ preferred, or EECS 183 equivalent)","English Composition (ENGLISH 125 equivalent)"],"recommendedCourses":[],"source":"https://www.engin.umich.edu/admissions/undergraduate-admissions/transfer-admissions/"},
  "university-of-michigan-cc40378b-industrial-and-operations-engineering-genuine": {"requiredCourses":["Competitive applicants have GPA 3.0 or higher; each prerequisite C or better (College of Engineering)","Calculus I (MATH 115 equivalent)","Calculus II (MATH 116 equivalent)","Calculus-based Physics I with Lab (PHYSICS 140 + 141 equivalent)","General Chemistry with Labs (CHEM 130 + 125/126, or CHEM 210 + 211 equivalent)","Computing (ENGR 101, C++ preferred, or EECS 183 equivalent)","English Composition (ENGLISH 125 equivalent)"],"recommendedCourses":[],"source":"https://www.engin.umich.edu/admissions/undergraduate-admissions/transfer-admissions/"},
  "university-of-michigan-cc40378b-materials-science-and-engineering-genuine": {"requiredCourses":["Competitive applicants have GPA 3.0 or higher; each prerequisite C or better (College of Engineering)","Calculus I (MATH 115 equivalent)","Calculus II (MATH 116 equivalent)","Calculus-based Physics I with Lab (PHYSICS 140 + 141 equivalent)","General Chemistry with Labs (CHEM 130 + 125/126, or CHEM 210 + 211 equivalent)","Computing (ENGR 101, C++ preferred, or EECS 183 equivalent)","English Composition (ENGLISH 125 equivalent)"],"recommendedCourses":[],"source":"https://www.engin.umich.edu/admissions/undergraduate-admissions/transfer-admissions/"},
  "university-of-michigan-cc40378b-business-administration-genuine": {"requiredCourses":["One of Calculus I, II, or III","ECON 101 - Principles of Microeconomics","First-Year Writing","Each course C- or better; C or better to transfer credit; maximum 45 transfer credits recognized; full-time enrollment in the most recent year required"],"recommendedCourses":[],"source":"https://michiganross.umich.edu/undergraduate/bba/admissions/transfer-applicants"},
  "university-of-michigan-cc40378b-information-genuine": {"requiredCourses":["First-Year Writing","Each course C or better; minimum 24 transferable credits completed or in progress; recommendation letter required"],"recommendedCourses":["Introductory Computer Programming, Python strongly recommended"],"source":"https://www.si.umich.edu/admissions-aid/apply/bachelor-science-information/new-transfer-students-bsi"},
  "university-of-michigan-cc40378b-naval-architecture-and-marine-engineering-genuine": {"requiredCourses":["Competitive applicants have GPA 3.0 or higher; each prerequisite C or better (College of Engineering)","Calculus I (MATH 115 equivalent)","Calculus II (MATH 116 equivalent)","Calculus-based Physics I with Lab (PHYSICS 140 + 141 equivalent)","General Chemistry with Labs (CHEM 130 + 125/126, or CHEM 210 + 211 equivalent)","Computing (ENGR 101, C++ preferred, or EECS 183 equivalent)","English Composition (ENGLISH 125 equivalent)"],"recommendedCourses":[],"source":"https://www.engin.umich.edu/admissions/undergraduate-admissions/transfer-admissions/"},
  "university-of-michigan-environmental-engineering-3a67eecb": {"requiredCourses":["Competitive applicants have GPA 3.0 or higher; each prerequisite C or better (College of Engineering)","Calculus I (MATH 115 equivalent)","Calculus II (MATH 116 equivalent)","Calculus-based Physics I with Lab (PHYSICS 140 + 141 equivalent)","General Chemistry with Labs (CHEM 130 + 125/126, or CHEM 210 + 211 equivalent)","Computing (ENGR 101, C++ preferred, or EECS 183 equivalent)","English Composition (ENGLISH 125 equivalent)"],"recommendedCourses":[],"source":"https://www.engin.umich.edu/admissions/undergraduate-admissions/transfer-admissions/"},
  "university-of-michigan-nuclear-eng-radiological-sci-5a6a32ec": {"requiredCourses":["Competitive applicants have GPA 3.0 or higher; each prerequisite C or better (College of Engineering)","Calculus I (MATH 115 equivalent)","Calculus II (MATH 116 equivalent)","Calculus-based Physics I with Lab (PHYSICS 140 + 141 equivalent)","General Chemistry with Labs (CHEM 130 + 125/126, or CHEM 210 + 211 equivalent)","Computing (ENGR 101, C++ preferred, or EECS 183 equivalent)","English Composition (ENGLISH 125 equivalent)"],"recommendedCourses":[],"source":"https://www.engin.umich.edu/admissions/undergraduate-admissions/transfer-admissions/"},
  "university-of-michigan-engineering-physics-82b87f71": {"requiredCourses":["Competitive applicants have GPA 3.0 or higher; each prerequisite C or better (College of Engineering)","Calculus I (MATH 115 equivalent)","Calculus II (MATH 116 equivalent)","Calculus-based Physics I with Lab (PHYSICS 140 + 141 equivalent)","General Chemistry with Labs (CHEM 130 + 125/126, or CHEM 210 + 211 equivalent)","Computing (ENGR 101, C++ preferred, or EECS 183 equivalent)","English Composition (ENGLISH 125 equivalent)"],"recommendedCourses":[],"source":"https://www.engin.umich.edu/admissions/undergraduate-admissions/transfer-admissions/"},
  "university-of-michigan-earth-systems-science-eng-4c063e80": {"requiredCourses":["Competitive applicants have GPA 3.0 or higher; each prerequisite C or better (College of Engineering)","Calculus I (MATH 115 equivalent)","Calculus II (MATH 116 equivalent)","Calculus-based Physics I with Lab (PHYSICS 140 + 141 equivalent)","General Chemistry with Labs (CHEM 130 + 125/126, or CHEM 210 + 211 equivalent)","Computing (ENGR 101, C++ preferred, or EECS 183 equivalent)","English Composition (ENGLISH 125 equivalent)"],"recommendedCourses":[],"source":"https://www.engin.umich.edu/admissions/undergraduate-admissions/transfer-admissions/"},
  "university-of-michigan-cc40378b-climate-and-meteorology-genuine": {"requiredCourses":["Competitive applicants have GPA 3.0 or higher; each prerequisite C or better (College of Engineering)","Calculus I (MATH 115 equivalent)","Calculus II (MATH 116 equivalent)","Calculus-based Physics I with Lab (PHYSICS 140 + 141 equivalent)","General Chemistry with Labs (CHEM 130 + 125/126, or CHEM 210 + 211 equivalent)","Computing (ENGR 101, C++ preferred, or EECS 183 equivalent)","English Composition (ENGLISH 125 equivalent)"],"recommendedCourses":[],"source":"https://www.engin.umich.edu/admissions/undergraduate-admissions/transfer-admissions/"},
  // University of Washington majors verified 2026-12-26 (admit.washington.edu)
  "university-of-washington-2fde0bf4-computer-science-genuine": {"requiredCourses":["Capacity-constrained major (Allen School); 30 graded credits, each prerequisite 2.0 or higher","Calculus I-III (MATH 124, 125, 126 equivalents)","Introductory Programming sequence (CSE 123 or 143 equivalent)","English Composition (5 credits)","Natural science (5 credits: physics, biology, chemistry, or approved list)"],"recommendedCourses":[],"source":"https://admit.washington.edu/majors/computer-science/"},
  "university-of-washington-2fde0bf4-computer-engineering-genuine": {"requiredCourses":["Capacity-constrained major (Allen School); 30 graded credits, each prerequisite 2.0 or higher","Calculus I-III (MATH 124, 125, 126 equivalents)","Introductory Programming sequence (CSE 123 or 143 equivalent)","Calculus-based Physics I (PHYS 121 or 141 equivalent)","English Composition (5 credits)"],"recommendedCourses":[],"source":"https://admit.washington.edu/majors/computer-engineering/"},
  "university-of-washington-2fde0bf4-informatics-genuine": {"requiredCourses":["Capacity-constrained major (iSchool); each prerequisite 2.0 or higher","One programming course (CSE 121/122/123/142/143/154/160/163 or INFO 180/201 equivalent)","One statistics course (STAT 220/221/290/311/390 or QMETH 201 equivalent)","One social science course"],"recommendedCourses":["INFO 102, 103, 201 equivalents","CSE 121 + 122 equivalents"],"source":"https://admit.washington.edu/majors/informatics/"},
  "university-of-washington-2fde0bf4-business-administration-genuine": {"requiredCourses":["Capacity-constrained major (Foster); 60 graded credits, each prerequisite 2.0 or higher, Writing Skills Assessment 3 or higher","Before application deadline: Business Calculus or Calculus I (MATH 112 or 124 equivalent)","Before application deadline: English Composition","Before application deadline: Financial Accounting (ACCTG 215 equivalent)","Before application deadline: Microeconomics or Macroeconomics (ECON 200 or 201 equivalent)","Before admission: both Microeconomics and Macroeconomics (ECON 200 and 201 equivalents)","Before admission: Managerial Accounting (ACCTG 225 equivalent)","Before admission: Business Law (MGMT 200 equivalent)","Before admission: Business Statistics (QMETH 201 equivalent)"],"recommendedCourses":[],"source":"https://foster.uw.edu/academics/degree-programs/undergraduate-programs/admissions/standard-admission/"},
  "university-of-washington-mechanical-engineering-c0a5a3b3": {"requiredCourses":["Capacity-constrained major: apply to UW and the department; each prerequisite 2.0 or higher, prerequisite cumulative GPA 2.5 or higher","Calculus I-III (MATH 124, 125, 126 equivalents)","General Chemistry I (CHEM 142 equivalent)","Calculus-based Physics I-II (PHYS 121, 122 equivalents)","Statics (AA 210 equivalent)","English Composition","Before autumn quarter: General Chemistry II (CHEM 152 equivalent)","Before autumn quarter: Calculus-based Physics III (PHYS 123 equivalent)","Before autumn quarter: Mechanics of Materials (CEE 220 equivalent)","Before autumn quarter: Thermodynamics (ME 230 equivalent)"],"recommendedCourses":[],"source":"https://admit.washington.edu/majors/mechanical-engineering/"},
  "university-of-washington-electrical-computer-engineering-6f7e3839": {"requiredCourses":["Capacity-constrained major: apply to UW and the department; each prerequisite 2.0 or higher, prerequisite cumulative GPA 2.5 or higher","Introductory Programming (CSE 122 or 142 equivalent)","Calculus I-III (MATH 124, 125, 126 equivalents)","Calculus-based Physics I-II (PHYS 121, 122 equivalents)","English Composition (5 credits)","Before autumn quarter: Programming II (CSE 123 or 143 equivalent)","Before autumn quarter: Differential Equations (MATH 207 equivalent)","Before autumn quarter: two of Biology, General Chemistry I, Linear Algebra/Multivariable Calculus, Physics III"],"recommendedCourses":[],"source":"https://admit.washington.edu/majors/electrical-and-computer-engineering/"},
  "university-of-washington-civil-engineering-0f67c487": {"requiredCourses":["Capacity-constrained major: apply to UW and the department; each prerequisite 2.0 or higher, prerequisite cumulative GPA 2.5 or higher; 60 credits","Calculus I-III (MATH 124, 125, 126 equivalents)","General Chemistry I (CHEM 142 equivalent)","Calculus-based Physics I-II (PHYS 121, 122 equivalents)","Statics (AA 210 equivalent)","English Composition","Before autumn quarter: Linear Algebra (MATH 208 equivalent)","Before autumn quarter: one programming course","Before autumn quarter: Mechanics of Materials (CEE 220 equivalent)","Before autumn quarter: Thermodynamics (ME 230 equivalent)"],"recommendedCourses":["Differential Equations (MATH 207 equivalent)","General Chemistry II (CHEM 152 equivalent)","Calculus-based Physics III (PHYS 123 equivalent)"],"source":"https://admit.washington.edu/majors/civil-engineering/"},
  "university-of-washington-chemical-engineering-2af07d02": {"requiredCourses":["Capacity-constrained major: apply to UW and the department; each prerequisite 2.0 or higher, prerequisite cumulative GPA 2.5 or higher; spring admission","General Chemistry I-II (CHEM 142, 152 equivalents)","Calculus I-III (MATH 124, 125, 126 equivalents)","Calculus-based Physics I (PHYS 121 equivalent)","English Composition","Before spring quarter: General Chemistry III (CHEM 162 equivalent)","Before spring quarter: Differential Equations (MATH 207 equivalent)","Before spring quarter: Calculus-based Physics II (PHYS 122 equivalent)","Before autumn quarter: Organic Chemistry I-II (CHEM 237, 238 equivalents)","Before autumn quarter: Material and Energy Balances (CHEME 310 equivalent)","Before autumn quarter: Chemical Engineering Computer Skills (CHEME 375 equivalent)","Before autumn quarter: Linear Algebra (MATH 208 equivalent)","Before autumn quarter: Calculus-based Physics III (PHYS 123 equivalent)"],"recommendedCourses":[],"source":"https://admit.washington.edu/majors/chemical-engineering/"},
  "university-of-washington-bioengineering-640262f1": {"requiredCourses":["Capacity-constrained major: apply to UW and the department; each prerequisite 2.0 or higher, prerequisite cumulative GPA 2.5 or higher; spring start","Calculus I-III (MATH 124, 125, 126 equivalents)","General Chemistry I-III (CHEM 142, 152, 162 equivalents)","Calculus-based Physics I (PHYS 121 equivalent)","English Composition (5 credits)","Before spring quarter: Organic Chemistry (CHEM 223 or 237 equivalent)","Before spring quarter: Introductory Biology I (BIOL 180 equivalent)","Before spring quarter: Calculus-based Physics II (PHYS 122 or 142 equivalent)","Before spring quarter: Scientific Computing (AMATH 301 equivalent, or one CSE course plus BIOEN 217)"],"recommendedCourses":[],"source":"https://admit.washington.edu/majors/bioengineering/"},
  "university-of-washington-aeronautics-astronautics-90d173bf": {"requiredCourses":["Capacity-constrained major: apply to UW and the department; each prerequisite 2.0 or higher, prerequisite cumulative GPA 2.5 or higher","Calculus I-III (MATH 124, 125, 126 equivalents)","Calculus-based Physics I-II (PHYS 121, 122 equivalents)","General Chemistry I (CHEM 142 equivalent)","Statics (AA 210 equivalent)","English Composition","Before the quarter: Differential Equations, Linear Algebra, Multivariable Calculus (MATH 207, 208, 224 equivalents)","Before the quarter: Calculus-based Physics III (PHYS 123 equivalent)","Before the quarter: Mechanics of Materials (CEE 220 equivalent)","Before the quarter: Thermodynamics (ME 230 equivalent)","Before the quarter: Dynamics (AA 260 equivalent)","Before the quarter: Scientific Computing (AMATH 301 equivalent)"],"recommendedCourses":[],"source":"https://admit.washington.edu/majors/aeronautics-astronautics/"},
  "university-of-washington-industrial-engineering-959055c7": {"requiredCourses":["Capacity-constrained major: apply to UW and the department; each prerequisite 2.0 or higher, prerequisite cumulative GPA 2.5 or higher","Calculus I-III (MATH 124, 125, 126 equivalents)","General Chemistry I (CHEM 142 equivalent)","Calculus-based Physics I-II (PHYS 121, 122 equivalents)","Statics (AA 210 equivalent)","English Composition","Before autumn quarter: General Chemistry II (CHEM 152 equivalent)","Before autumn quarter: Calculus-based Physics III (PHYS 123 equivalent)","Before autumn quarter: Mechanics of Materials or Thermodynamics (CEE 220 or ME 230 equivalent)"],"recommendedCourses":[],"source":"https://admit.washington.edu/majors/industrial-systems-engineering/"},
  "university-of-washington-materials-science-engineering-2bf0cfaf": {"requiredCourses":["Capacity-constrained major: apply to UW and the department; each prerequisite 2.0 or higher, prerequisite cumulative GPA 2.5 or higher; 64 credits, GPA 2.5 or higher","General Chemistry I-II (CHEM 142, 152 equivalents)","Calculus I-III (MATH 124, 125, 126 equivalents)","Calculus-based Physics I-II (PHYS 121, 122 equivalents)","English Composition","Before autumn quarter: one programming course","Before autumn quarter: Differential Equations (MATH 207 equivalent)","Before autumn quarter: Introduction to Materials Science (MSE 170 equivalent)"],"recommendedCourses":[],"source":"https://admit.washington.edu/majors/materials-science-engineering/"},
  "university-of-washington-environmental-engineering-d3e41eda": {"requiredCourses":["Capacity-constrained major: apply to UW and the department; each prerequisite 2.0 or higher, prerequisite cumulative GPA 2.5 or higher; 60 credits","Calculus I-III (MATH 124, 125, 126 equivalents)","General Chemistry I-II (CHEM 142, 152 equivalents)","Calculus-based Physics I-II (PHYS 121, 122 equivalents)","Statics (AA 210 equivalent)","English Composition","Before autumn quarter: Differential Equations (MATH 207 or AMATH 351 equivalent)","Before autumn quarter: Introductory Biology I (BIOL 180 equivalent)","Before autumn quarter: one programming course"],"recommendedCourses":["Dynamics (AA 260 equivalent)","Linear Algebra (MATH 208 or AMATH 352 equivalent)"],"source":"https://admit.washington.edu/majors/environmental-engineering/"},
  "university-of-washington-2fde0bf4-human-centered-design-engineering-genuine": {"requiredCourses":["Capacity-constrained major: apply to UW and the department; each prerequisite 2.0 or higher, prerequisite cumulative GPA 2.5 or higher","English Composition (5 credits)","Mathematics (10 credits from MATH 124/125/126 or QSCI 291/292 equivalents)","One statistics course","Three natural science courses (biology, chemistry, or physics list)","One programming course (CSE 121/122/123/142/160 equivalent)"],"recommendedCourses":[],"source":"https://admit.washington.edu/majors/hcde/"},
  "university-of-washington-2fde0bf4-economics-genuine": {"requiredCourses":["Capacity-constrained major; overall and prerequisite GPA 2.5 or higher, each prerequisite 2.0 or higher","Microeconomics and Macroeconomics (ECON 200, 201 equivalents)","One statistics course (STAT 311/390 or QSCI 340/341/381 equivalent)","Calculus I (MATH 124, 134, or 145 equivalent)","English Composition"],"recommendedCourses":[],"source":"https://admit.washington.edu/majors/economics/"},
  "university-of-washington-2fde0bf4-psychology-genuine": {"requiredCourses":["Capacity-constrained major; prerequisite cumulative GPA 2.5 or higher, each 2.0 or higher","Introduction to Psychology (PSYCH 101 equivalent)","Biopsychology (PSYCH 202 equivalent)","Research Methods (PSYCH 209 equivalent)","One mathematics course (MATH 111/112/120/124 equivalent)"],"recommendedCourses":[],"source":"https://admit.washington.edu/majors/psychology/"},
  "university-of-washington-2fde0bf4-biology-genuine": {"requiredCourses":["Capacity-constrained major; each prerequisite 2.0 or higher, completed prerequisite cumulative GPA 2.5 or higher","Introductory Biology I-III (BIOL 180, 200, 220 equivalents)"],"recommendedCourses":[],"source":"https://admit.washington.edu/majors/biology/"},
  "university-of-washington-2fde0bf4-biochemistry-genuine": {"requiredCourses":["Capacity-constrained major","Regular admission: Introductory Biology I-II (BIOL 180, 200 equivalents)","Regular admission: general chemistry series","Regular admission: organic chemistry series (CHEM 237/238 or 335/336 equivalents)","Regular admission: Calculus I-II (MATH 124, 125 equivalents)","Direct Transfer admission: Introductory Biology I (BIOL 180 equivalent)","Direct Transfer admission: General Chemistry I-III (CHEM 142, 152, 162 equivalents)","Direct Transfer admission: Calculus I-II (MATH 124, 125 equivalents)"],"recommendedCourses":[],"source":"https://admit.washington.edu/majors/biochemistry/"},
  "university-of-washington-2fde0bf4-chemistry-genuine": {"requiredCourses":["Minimum-requirements major; each prerequisite 2.0 or higher, prerequisite cumulative GPA 2.5 or higher","General chemistry series","One physics sequence (PHYS 114/115, 121/122, or 141/142 equivalents)","Calculus I-II (MATH 124, 125 equivalents)"],"recommendedCourses":["Calculus-based Physics I-II (PHYS 121, 122 equivalents)"],"source":"https://chem.washington.edu/undergraduate-admissions-chemistry"},
  "university-of-washington-2fde0bf4-physics-genuine": {"requiredCourses":["Capacity-constrained major","Standard: Calculus-based Physics I-III (PHYS 121, 122, 123 equivalents)","Standard: Calculus I-III (MATH 124, 125, 126 equivalents)","Early (transfer): Physics I-II complete with III in progress, Calculus I-II complete with III in progress"],"recommendedCourses":["Upper-division mathematics","PHYS 224, 225, 227 equivalents"],"source":"https://admit.washington.edu/majors/physics/"},
  "university-of-washington-2fde0bf4-mathematics-genuine": {"requiredCourses":["Minimum-requirements major; each prerequisite 2.0 or higher, prerequisite cumulative GPA 3.20 or higher","Calculus I-III (MATH 124, 125, 126 equivalents)","MATH 200 or 300 equivalent","Linear Algebra (MATH 208 equivalent)"],"recommendedCourses":[],"source":"https://admit.washington.edu/majors/mathematics/"},
  "university-of-washington-2fde0bf4-applied-mathematics-genuine": {"requiredCourses":["Capacity-constrained major; each prerequisite 2.0 or higher, typical prerequisite cumulative GPA 2.5 or higher","Calculus I-III (MATH 124, 125, 126 equivalents)","Scientific Computing (AMATH 301 equivalent)"],"recommendedCourses":[],"source":"https://admit.washington.edu/majors/applied-mathematics/"},
  "university-of-washington-2fde0bf4-communication-genuine": {"requiredCourses":["Capacity-constrained major; communication and overall GPA 2.5 or higher","Introduction to Communication (COM 200 equivalent, 2.5 or higher)","One additional 200-level communication course (2.5 or higher)"],"recommendedCourses":[],"source":"https://admit.washington.edu/majors/communication/"},
  "university-of-washington-2fde0bf4-political-science-genuine": {"requiredCourses":["Minimum-requirements major; GPA 2.0 or higher","Political science coursework (15 credits from POL S 101/201/202/203/204 equivalents)"],"recommendedCourses":[],"source":"https://admit.washington.edu/majors/political-science/"},
  "university-of-washington-2fde0bf4-sociology-genuine": {"requiredCourses":["Minimum-requirements major; overall GPA 2.0 or higher, UW sociology GPA 2.5 or higher","One sociology course (5 credits)","Sociology theory/methods (SOC 300 equivalent)"],"recommendedCourses":[],"source":"https://admit.washington.edu/majors/sociology/"},
  "university-of-washington-2fde0bf4-history-genuine": {"requiredCourses":["Minimum-requirements major","History coursework (10 credits, GPA 2.5 or higher)","Writing coursework (10 credits, each 2.0 or higher)"],"recommendedCourses":[],"source":"https://admit.washington.edu/majors/history/"},
  "university-of-washington-2fde0bf4-english-genuine": {"requiredCourses":["Minimum-requirements major; no required prerequisite courses","Cumulative GPA 2.0 or higher and English GPA 2.5 or higher"],"recommendedCourses":[],"source":"https://admit.washington.edu/majors/english/"},
  "university-of-washington-2fde0bf4-philosophy-genuine": {"requiredCourses":["Minimum-requirements major; GPA 2.0 or higher","Philosophy coursework (10 credits)"],"recommendedCourses":[],"source":"https://admit.washington.edu/majors/philosophy/"},
  // University of Virginia majors verified 2026-12-27 (admission.virginia.edu
  // transfer course requirements; admission is by school, not by major.
  // Biomedical Engineering verified:false: department-specific prerequisites
  // are not published on the official transfer page.)
  "university-of-virginia-uva-d1b41986-computer-science-genuine": {"requiredCourses": ["Admission is to the College of Arts & Sciences, not by major; the following are the College transfer course requirements (third-year applicants should complete most or all, second-year applicants at least half, plus two or three additional Disciplines courses depending on entry year)", "English Composition I (First Writing Requirement)", "English Composition II (First Writing Requirement)", "World Language through intermediate level (202 level)", "Quantification, Computation, and Data Analysis (QCD): two courses (6-8 credits)", "Artistic, Interpretive, and Philosophical Inquiry (one course, 3 credits)", "Chemical, Mathematical, and Physical Universe (one course, 3-4 credits)", "Cultures and Societies of the World (one course, 3 credits)", "Historical Perspectives (one course, 3 credits)", "Living Systems (one course, 3-4 credits)", "Science and Society (one course, 3-4 credits)", "Social and Economic Systems (one course, 3 credits)"], "recommendedCourses": [], "source": "https://admission.virginia.edu/transfer/transfer-course-requirements", "requiredExpectation": "most-or-half"},
  "university-of-virginia-uva-d1b41986-economics-genuine": {"requiredCourses": ["Admission is to the College of Arts & Sciences, not by major; the following are the College transfer course requirements (third-year applicants should complete most or all, second-year applicants at least half, plus two or three additional Disciplines courses depending on entry year)", "English Composition I (First Writing Requirement)", "English Composition II (First Writing Requirement)", "World Language through intermediate level (202 level)", "Quantification, Computation, and Data Analysis (QCD): two courses (6-8 credits)", "Artistic, Interpretive, and Philosophical Inquiry (one course, 3 credits)", "Chemical, Mathematical, and Physical Universe (one course, 3-4 credits)", "Cultures and Societies of the World (one course, 3 credits)", "Historical Perspectives (one course, 3 credits)", "Living Systems (one course, 3-4 credits)", "Science and Society (one course, 3-4 credits)", "Social and Economic Systems (one course, 3 credits)"], "recommendedCourses": [], "source": "https://admission.virginia.edu/transfer/transfer-course-requirements", "requiredExpectation": "most-or-half"},
  "university-of-virginia-uva-d1b41986-psychology-genuine": {"requiredCourses": ["Admission is to the College of Arts & Sciences, not by major; the following are the College transfer course requirements (third-year applicants should complete most or all, second-year applicants at least half, plus two or three additional Disciplines courses depending on entry year)", "English Composition I (First Writing Requirement)", "English Composition II (First Writing Requirement)", "World Language through intermediate level (202 level)", "Quantification, Computation, and Data Analysis (QCD): two courses (6-8 credits)", "Artistic, Interpretive, and Philosophical Inquiry (one course, 3 credits)", "Chemical, Mathematical, and Physical Universe (one course, 3-4 credits)", "Cultures and Societies of the World (one course, 3 credits)", "Historical Perspectives (one course, 3 credits)", "Living Systems (one course, 3-4 credits)", "Science and Society (one course, 3-4 credits)", "Social and Economic Systems (one course, 3 credits)"], "recommendedCourses": [], "source": "https://admission.virginia.edu/transfer/transfer-course-requirements", "requiredExpectation": "most-or-half"},
  "university-of-virginia-uva-d1b41986-sociology-genuine": {"requiredCourses": ["Admission is to the College of Arts & Sciences, not by major; the following are the College transfer course requirements (third-year applicants should complete most or all, second-year applicants at least half, plus two or three additional Disciplines courses depending on entry year)", "English Composition I (First Writing Requirement)", "English Composition II (First Writing Requirement)", "World Language through intermediate level (202 level)", "Quantification, Computation, and Data Analysis (QCD): two courses (6-8 credits)", "Artistic, Interpretive, and Philosophical Inquiry (one course, 3 credits)", "Chemical, Mathematical, and Physical Universe (one course, 3-4 credits)", "Cultures and Societies of the World (one course, 3 credits)", "Historical Perspectives (one course, 3 credits)", "Living Systems (one course, 3-4 credits)", "Science and Society (one course, 3-4 credits)", "Social and Economic Systems (one course, 3 credits)"], "recommendedCourses": [], "source": "https://admission.virginia.edu/transfer/transfer-course-requirements", "requiredExpectation": "most-or-half"},
  "university-of-virginia-uva-d1b41986-history-genuine": {"requiredCourses": ["Admission is to the College of Arts & Sciences, not by major; the following are the College transfer course requirements (third-year applicants should complete most or all, second-year applicants at least half, plus two or three additional Disciplines courses depending on entry year)", "English Composition I (First Writing Requirement)", "English Composition II (First Writing Requirement)", "World Language through intermediate level (202 level)", "Quantification, Computation, and Data Analysis (QCD): two courses (6-8 credits)", "Artistic, Interpretive, and Philosophical Inquiry (one course, 3 credits)", "Chemical, Mathematical, and Physical Universe (one course, 3-4 credits)", "Cultures and Societies of the World (one course, 3 credits)", "Historical Perspectives (one course, 3 credits)", "Living Systems (one course, 3-4 credits)", "Science and Society (one course, 3-4 credits)", "Social and Economic Systems (one course, 3 credits)"], "recommendedCourses": [], "source": "https://admission.virginia.edu/transfer/transfer-course-requirements", "requiredExpectation": "most-or-half"},
  "university-of-virginia-uva-d1b41986-english-genuine": {"requiredCourses": ["Admission is to the College of Arts & Sciences, not by major; the following are the College transfer course requirements (third-year applicants should complete most or all, second-year applicants at least half, plus two or three additional Disciplines courses depending on entry year)", "English Composition I (First Writing Requirement)", "English Composition II (First Writing Requirement)", "World Language through intermediate level (202 level)", "Quantification, Computation, and Data Analysis (QCD): two courses (6-8 credits)", "Artistic, Interpretive, and Philosophical Inquiry (one course, 3 credits)", "Chemical, Mathematical, and Physical Universe (one course, 3-4 credits)", "Cultures and Societies of the World (one course, 3 credits)", "Historical Perspectives (one course, 3 credits)", "Living Systems (one course, 3-4 credits)", "Science and Society (one course, 3-4 credits)", "Social and Economic Systems (one course, 3 credits)"], "recommendedCourses": [], "source": "https://admission.virginia.edu/transfer/transfer-course-requirements", "requiredExpectation": "most-or-half"},
  "university-of-virginia-uva-d1b41986-biology-genuine": {"requiredCourses": ["Admission is to the College of Arts & Sciences, not by major; the following are the College transfer course requirements (third-year applicants should complete most or all, second-year applicants at least half, plus two or three additional Disciplines courses depending on entry year)", "English Composition I (First Writing Requirement)", "English Composition II (First Writing Requirement)", "World Language through intermediate level (202 level)", "Quantification, Computation, and Data Analysis (QCD): two courses (6-8 credits)", "Artistic, Interpretive, and Philosophical Inquiry (one course, 3 credits)", "Chemical, Mathematical, and Physical Universe (one course, 3-4 credits)", "Cultures and Societies of the World (one course, 3 credits)", "Historical Perspectives (one course, 3 credits)", "Living Systems (one course, 3-4 credits)", "Science and Society (one course, 3-4 credits)", "Social and Economic Systems (one course, 3 credits)"], "recommendedCourses": [], "source": "https://admission.virginia.edu/transfer/transfer-course-requirements", "requiredExpectation": "most-or-half"},
  "university-of-virginia-uva-d1b41986-chemistry-genuine": {"requiredCourses": ["Admission is to the College of Arts & Sciences, not by major; the following are the College transfer course requirements (third-year applicants should complete most or all, second-year applicants at least half, plus two or three additional Disciplines courses depending on entry year)", "English Composition I (First Writing Requirement)", "English Composition II (First Writing Requirement)", "World Language through intermediate level (202 level)", "Quantification, Computation, and Data Analysis (QCD): two courses (6-8 credits)", "Artistic, Interpretive, and Philosophical Inquiry (one course, 3 credits)", "Chemical, Mathematical, and Physical Universe (one course, 3-4 credits)", "Cultures and Societies of the World (one course, 3 credits)", "Historical Perspectives (one course, 3 credits)", "Living Systems (one course, 3-4 credits)", "Science and Society (one course, 3-4 credits)", "Social and Economic Systems (one course, 3 credits)"], "recommendedCourses": [], "source": "https://admission.virginia.edu/transfer/transfer-course-requirements", "requiredExpectation": "most-or-half"},
  "university-of-virginia-uva-d1b41986-physics-genuine": {"requiredCourses": ["Admission is to the College of Arts & Sciences, not by major; the following are the College transfer course requirements (third-year applicants should complete most or all, second-year applicants at least half, plus two or three additional Disciplines courses depending on entry year)", "English Composition I (First Writing Requirement)", "English Composition II (First Writing Requirement)", "World Language through intermediate level (202 level)", "Quantification, Computation, and Data Analysis (QCD): two courses (6-8 credits)", "Artistic, Interpretive, and Philosophical Inquiry (one course, 3 credits)", "Chemical, Mathematical, and Physical Universe (one course, 3-4 credits)", "Cultures and Societies of the World (one course, 3 credits)", "Historical Perspectives (one course, 3 credits)", "Living Systems (one course, 3-4 credits)", "Science and Society (one course, 3-4 credits)", "Social and Economic Systems (one course, 3 credits)"], "recommendedCourses": [], "source": "https://admission.virginia.edu/transfer/transfer-course-requirements", "requiredExpectation": "most-or-half"},
  "university-of-virginia-uva-d1b41986-mathematics-genuine": {"requiredCourses": ["Admission is to the College of Arts & Sciences, not by major; the following are the College transfer course requirements (third-year applicants should complete most or all, second-year applicants at least half, plus two or three additional Disciplines courses depending on entry year)", "English Composition I (First Writing Requirement)", "English Composition II (First Writing Requirement)", "World Language through intermediate level (202 level)", "Quantification, Computation, and Data Analysis (QCD): two courses (6-8 credits)", "Artistic, Interpretive, and Philosophical Inquiry (one course, 3 credits)", "Chemical, Mathematical, and Physical Universe (one course, 3-4 credits)", "Cultures and Societies of the World (one course, 3 credits)", "Historical Perspectives (one course, 3 credits)", "Living Systems (one course, 3-4 credits)", "Science and Society (one course, 3-4 credits)", "Social and Economic Systems (one course, 3 credits)"], "recommendedCourses": [], "source": "https://admission.virginia.edu/transfer/transfer-course-requirements", "requiredExpectation": "most-or-half"},
  "university-of-virginia-uva-d1b41986-statistics-genuine": {"requiredCourses": ["Admission is to the College of Arts & Sciences, not by major; the following are the College transfer course requirements (third-year applicants should complete most or all, second-year applicants at least half, plus two or three additional Disciplines courses depending on entry year)", "English Composition I (First Writing Requirement)", "English Composition II (First Writing Requirement)", "World Language through intermediate level (202 level)", "Quantification, Computation, and Data Analysis (QCD): two courses (6-8 credits)", "Artistic, Interpretive, and Philosophical Inquiry (one course, 3 credits)", "Chemical, Mathematical, and Physical Universe (one course, 3-4 credits)", "Cultures and Societies of the World (one course, 3 credits)", "Historical Perspectives (one course, 3 credits)", "Living Systems (one course, 3-4 credits)", "Science and Society (one course, 3-4 credits)", "Social and Economic Systems (one course, 3 credits)"], "recommendedCourses": [], "source": "https://admission.virginia.edu/transfer/transfer-course-requirements", "requiredExpectation": "most-or-half"},
  "university-of-virginia-uva-d1b41986-philosophy-genuine": {"requiredCourses": ["Admission is to the College of Arts & Sciences, not by major; the following are the College transfer course requirements (third-year applicants should complete most or all, second-year applicants at least half, plus two or three additional Disciplines courses depending on entry year)", "English Composition I (First Writing Requirement)", "English Composition II (First Writing Requirement)", "World Language through intermediate level (202 level)", "Quantification, Computation, and Data Analysis (QCD): two courses (6-8 credits)", "Artistic, Interpretive, and Philosophical Inquiry (one course, 3 credits)", "Chemical, Mathematical, and Physical Universe (one course, 3-4 credits)", "Cultures and Societies of the World (one course, 3 credits)", "Historical Perspectives (one course, 3 credits)", "Living Systems (one course, 3-4 credits)", "Science and Society (one course, 3-4 credits)", "Social and Economic Systems (one course, 3 credits)"], "recommendedCourses": [], "source": "https://admission.virginia.edu/transfer/transfer-course-requirements", "requiredExpectation": "most-or-half"},
  "university-of-virginia-uva-d1b41986-data-science-genuine": {"requiredCourses": ["Admission is to the School of Data Science (B.S. in Data Science, three-year program entered as a second-year student)", "Foundations of Data Science equivalent (DS 1001: introductory data course from data science, statistics, computer science, mathematics, quantitative reasoning, or research methods)", "Introduction to Programming equivalent (DS 1002: fundamental programming and computational problem-solving)"], "recommendedCourses": ["Calculus I"], "source": "https://admission.virginia.edu/transfer/transfer-course-requirements"},
  "university-of-virginia-uva-d1b41986-nursing-genuine": {"requiredCourses": ["Admission is to the School of Nursing (B.S.N., entered as a second-year student; minimum 30 semester hours); the four prerequisites below must be completed with a grade of C or better before the fall start", "Human Anatomy and Physiology I with Lab (4 credits)", "Human Anatomy and Physiology II with Lab (4 credits)", "Microbiology (3-4 credits)", "Chemistry (3-4 credits)"], "recommendedCourses": ["English Composition I", "English Composition II", "Social Science / History", "Humanities / Fine Arts"], "source": "https://admission.virginia.edu/transfer/transfer-course-requirements"},
  "university-of-virginia-uva-civil-engineering-adffe279": {"requiredCourses": ["Admission is to the School of Engineering & Applied Science, not directly to a major; the following are the School transfer course requirements", "Calculus II", "Multivariable Calculus", "Calculus-Based Physics I with Lab", "Calculus-Based Physics II with Lab", "General Chemistry with Lab (4 credits)", "Introduction to Programming (preferably Python)", "English Composition I", "English Composition II"], "recommendedCourses": ["Differential Equations"], "source": "https://admission.virginia.edu/transfer/transfer-course-requirements"},
  "university-of-virginia-uva-chemical-engineering-ced62532": {"requiredCourses": ["Admission is to the School of Engineering & Applied Science, not directly to a major; the following are the School transfer course requirements", "Calculus II", "Multivariable Calculus", "Calculus-Based Physics I with Lab", "Calculus-Based Physics II with Lab", "General Chemistry with Lab (4 credits)", "Introduction to Programming (preferably Python)", "English Composition I", "English Composition II"], "recommendedCourses": ["Differential Equations"], "source": "https://admission.virginia.edu/transfer/transfer-course-requirements"},
  "university-of-virginia-uva-aerospace-engineering-mae-5c726836": {"requiredCourses": ["Admission is to the School of Engineering & Applied Science, not directly to a major; the following are the School transfer course requirements", "Calculus II", "Multivariable Calculus", "Calculus-Based Physics I with Lab", "Calculus-Based Physics II with Lab", "General Chemistry with Lab (4 credits)", "Introduction to Programming (preferably Python)", "English Composition I", "English Composition II"], "recommendedCourses": ["Differential Equations"], "source": "https://admission.virginia.edu/transfer/transfer-course-requirements"},
  "university-of-virginia-uva-computer-engineering-ece-2fce7a83": {"requiredCourses": ["Admission is to the School of Engineering & Applied Science, not directly to a major; the following are the School transfer course requirements", "Calculus II", "Multivariable Calculus", "Calculus-Based Physics I with Lab", "Calculus-Based Physics II with Lab", "General Chemistry with Lab (4 credits)", "Introduction to Programming (preferably Python)", "English Composition I", "English Composition II"], "recommendedCourses": ["Differential Equations"], "source": "https://admission.virginia.edu/transfer/transfer-course-requirements"},
  "university-of-virginia-uva-computer-science-bscs-c0b4327a": {"requiredCourses": ["Admission is to the School of Engineering & Applied Science, not directly to a major; the following are the School transfer course requirements", "Calculus II", "Multivariable Calculus", "Calculus-Based Physics I with Lab", "Calculus-Based Physics II with Lab", "General Chemistry with Lab (4 credits)", "Introduction to Programming (preferably Python)", "English Composition I", "English Composition II"], "recommendedCourses": ["Differential Equations"], "source": "https://admission.virginia.edu/transfer/transfer-course-requirements"},
  "university-of-virginia-uva-electrical-engineering-ece-b1e94833": {"requiredCourses": ["Admission is to the School of Engineering & Applied Science, not directly to a major; the following are the School transfer course requirements", "Calculus II", "Multivariable Calculus", "Calculus-Based Physics I with Lab", "Calculus-Based Physics II with Lab", "General Chemistry with Lab (4 credits)", "Introduction to Programming (preferably Python)", "English Composition I", "English Composition II"], "recommendedCourses": ["Differential Equations"], "source": "https://admission.virginia.edu/transfer/transfer-course-requirements"},
  "university-of-virginia-uva-materials-science-engineering-8463dd31": {"requiredCourses": ["Admission is to the School of Engineering & Applied Science, not directly to a major; the following are the School transfer course requirements", "Calculus II", "Multivariable Calculus", "Calculus-Based Physics I with Lab", "Calculus-Based Physics II with Lab", "General Chemistry with Lab (4 credits)", "Introduction to Programming (preferably Python)", "English Composition I", "English Composition II"], "recommendedCourses": ["Differential Equations"], "source": "https://admission.virginia.edu/transfer/transfer-course-requirements"},
  "university-of-virginia-uva-mechanical-engineering-mae-2f212819": {"requiredCourses": ["Admission is to the School of Engineering & Applied Science, not directly to a major; the following are the School transfer course requirements", "Calculus II", "Multivariable Calculus", "Calculus-Based Physics I with Lab", "Calculus-Based Physics II with Lab", "General Chemistry with Lab (4 credits)", "Introduction to Programming (preferably Python)", "English Composition I", "English Composition II"], "recommendedCourses": ["Differential Equations"], "source": "https://admission.virginia.edu/transfer/transfer-course-requirements"},
  "university-of-virginia-uva-systems-engineering-3fdd523e": {"requiredCourses": ["Admission is to the School of Engineering & Applied Science, not directly to a major; the following are the School transfer course requirements", "Calculus II", "Multivariable Calculus", "Calculus-Based Physics I with Lab", "Calculus-Based Physics II with Lab", "General Chemistry with Lab (4 credits)", "Introduction to Programming (preferably Python)", "English Composition I", "English Composition II"], "recommendedCourses": ["Differential Equations"], "source": "https://admission.virginia.edu/transfer/transfer-course-requirements"},
  "university-of-virginia-uva-biomedical-engineering-59eb52bd": {"requiredCourses": ["Admission is to the School of Engineering & Applied Science, not directly to a major; the following are the School transfer course requirements", "Calculus II", "Multivariable Calculus", "Calculus-Based Physics I with Lab", "Calculus-Based Physics II with Lab", "General Chemistry with Lab (4 credits)", "Introduction to Programming (preferably Python)", "English Composition I", "English Composition II", "Biomedical Engineering has specific course prerequisite requirements beyond the School list; contact the department (per UVA Admission)"], "recommendedCourses": ["Differential Equations"], "source": "https://admission.virginia.edu/transfer/transfer-course-requirements", "verified": false},
  // Columbia University majors verified 2026-12-28 (undergrad.admissions.columbia.edu/apply/transfer + FAQ:
  // admission is by school (Columbia College / Columbia Engineering), not by major, and Columbia states
  // there aren't any courses that are strictly required for transfer admission. SEAS recommended courses
  // are the majority-of-successful-applicants pattern, NOT requirements.)
  "columbia-university-computer-science-076efe80": {"requiredCourses": ["Admission is to Columbia College or Columbia Engineering, not by major (this major is offered in both schools); no specific prerequisite courses are required for transfer admission - the recommended courses below reflect Columbia Engineering's expectation for successful applicants and apply only if you apply to Columbia Engineering; Columbia College recommends only courses similar in content to its own courses"], "recommendedCourses": ["Calculus I", "Calculus II", "Physics I", "Physics II", "General Chemistry I"], "source": "https://undergrad.admissions.columbia.edu/apply/transfer"},
  "columbia-university-computer-engineering-dd7db8a1": {"requiredCourses": ["Admission is to Columbia Engineering (The Fu Foundation School of Engineering and Applied Science), not by major; no specific prerequisite courses are required for transfer admission - Columbia states there aren't any courses that are strictly required, recommends a course of study similar to its First Year-Sophomore program, and notes the majority of successful applicants with first-year standing have completed the recommended courses below"], "recommendedCourses": ["Calculus I", "Calculus II", "Physics I", "Physics II", "General Chemistry I"], "source": "https://undergrad.admissions.columbia.edu/apply/transfer"},
  "columbia-university-electrical-engineering-47fdaf94": {"requiredCourses": ["Admission is to Columbia Engineering (The Fu Foundation School of Engineering and Applied Science), not by major; no specific prerequisite courses are required for transfer admission - Columbia states there aren't any courses that are strictly required, recommends a course of study similar to its First Year-Sophomore program, and notes the majority of successful applicants with first-year standing have completed the recommended courses below"], "recommendedCourses": ["Calculus I", "Calculus II", "Physics I", "Physics II", "General Chemistry I"], "source": "https://undergrad.admissions.columbia.edu/apply/transfer"},
  "columbia-university-mechanical-engineering-e3d2410b": {"requiredCourses": ["Admission is to Columbia Engineering (The Fu Foundation School of Engineering and Applied Science), not by major; no specific prerequisite courses are required for transfer admission - Columbia states there aren't any courses that are strictly required, recommends a course of study similar to its First Year-Sophomore program, and notes the majority of successful applicants with first-year standing have completed the recommended courses below"], "recommendedCourses": ["Calculus I", "Calculus II", "Physics I", "Physics II", "General Chemistry I"], "source": "https://undergrad.admissions.columbia.edu/apply/transfer"},
  "columbia-university-biomedical-engineering-98634bff": {"requiredCourses": ["Admission is to Columbia Engineering (The Fu Foundation School of Engineering and Applied Science), not by major; no specific prerequisite courses are required for transfer admission - Columbia states there aren't any courses that are strictly required, recommends a course of study similar to its First Year-Sophomore program, and notes the majority of successful applicants with first-year standing have completed the recommended courses below"], "recommendedCourses": ["Calculus I", "Calculus II", "Physics I", "Physics II", "General Chemistry I"], "source": "https://undergrad.admissions.columbia.edu/apply/transfer"},
  "columbia-university-chemical-engineering-d13bfdbf": {"requiredCourses": ["Admission is to Columbia Engineering (The Fu Foundation School of Engineering and Applied Science), not by major; no specific prerequisite courses are required for transfer admission - Columbia states there aren't any courses that are strictly required, recommends a course of study similar to its First Year-Sophomore program, and notes the majority of successful applicants with first-year standing have completed the recommended courses below"], "recommendedCourses": ["Calculus I", "Calculus II", "Physics I", "Physics II", "General Chemistry I"], "source": "https://undergrad.admissions.columbia.edu/apply/transfer"},
  "columbia-university-fafc3474-civil-engineering-genuine": {"requiredCourses": ["Admission is to Columbia Engineering (The Fu Foundation School of Engineering and Applied Science), not by major; no specific prerequisite courses are required for transfer admission - Columbia states there aren't any courses that are strictly required, recommends a course of study similar to its First Year-Sophomore program, and notes the majority of successful applicants with first-year standing have completed the recommended courses below"], "recommendedCourses": ["Calculus I", "Calculus II", "Physics I", "Physics II", "General Chemistry I"], "source": "https://undergrad.admissions.columbia.edu/apply/transfer"},
  "columbia-university-fafc3474-earth-and-environmental-engineering-genuine": {"requiredCourses": ["Admission is to Columbia Engineering (The Fu Foundation School of Engineering and Applied Science), not by major; no specific prerequisite courses are required for transfer admission - Columbia states there aren't any courses that are strictly required, recommends a course of study similar to its First Year-Sophomore program, and notes the majority of successful applicants with first-year standing have completed the recommended courses below"], "recommendedCourses": ["Calculus I", "Calculus II", "Physics I", "Physics II", "General Chemistry I"], "source": "https://undergrad.admissions.columbia.edu/apply/transfer"},
  "columbia-university-fafc3474-industrial-engineering-genuine": {"requiredCourses": ["Admission is to Columbia Engineering (The Fu Foundation School of Engineering and Applied Science), not by major; no specific prerequisite courses are required for transfer admission - Columbia states there aren't any courses that are strictly required, recommends a course of study similar to its First Year-Sophomore program, and notes the majority of successful applicants with first-year standing have completed the recommended courses below"], "recommendedCourses": ["Calculus I", "Calculus II", "Physics I", "Physics II", "General Chemistry I"], "source": "https://undergrad.admissions.columbia.edu/apply/transfer"},
  "columbia-university-fafc3474-operations-research-genuine": {"requiredCourses": ["Admission is to Columbia Engineering (The Fu Foundation School of Engineering and Applied Science), not by major; no specific prerequisite courses are required for transfer admission - Columbia states there aren't any courses that are strictly required, recommends a course of study similar to its First Year-Sophomore program, and notes the majority of successful applicants with first-year standing have completed the recommended courses below"], "recommendedCourses": ["Calculus I", "Calculus II", "Physics I", "Physics II", "General Chemistry I"], "source": "https://undergrad.admissions.columbia.edu/apply/transfer"},
  "columbia-university-fafc3474-applied-mathematics-genuine": {"requiredCourses": ["Admission is to Columbia College or Columbia Engineering, not by major (this major is offered in both schools); no specific prerequisite courses are required for transfer admission - the recommended courses below reflect Columbia Engineering's expectation for successful applicants and apply only if you apply to Columbia Engineering; Columbia College recommends only courses similar in content to its own courses"], "recommendedCourses": ["Calculus I", "Calculus II", "Physics I", "Physics II", "General Chemistry I"], "source": "https://undergrad.admissions.columbia.edu/apply/transfer"},
  "columbia-university-fafc3474-applied-physics-genuine": {"requiredCourses": ["Admission is to Columbia Engineering (The Fu Foundation School of Engineering and Applied Science), not by major; no specific prerequisite courses are required for transfer admission - Columbia states there aren't any courses that are strictly required, recommends a course of study similar to its First Year-Sophomore program, and notes the majority of successful applicants with first-year standing have completed the recommended courses below"], "recommendedCourses": ["Calculus I", "Calculus II", "Physics I", "Physics II", "General Chemistry I"], "source": "https://undergrad.admissions.columbia.edu/apply/transfer"},
  "columbia-university-fafc3474-materials-science-and-engineering-genuine": {"requiredCourses": ["Admission is to Columbia Engineering (The Fu Foundation School of Engineering and Applied Science), not by major; no specific prerequisite courses are required for transfer admission - Columbia states there aren't any courses that are strictly required, recommends a course of study similar to its First Year-Sophomore program, and notes the majority of successful applicants with first-year standing have completed the recommended courses below"], "recommendedCourses": ["Calculus I", "Calculus II", "Physics I", "Physics II", "General Chemistry I"], "source": "https://undergrad.admissions.columbia.edu/apply/transfer"},
  "columbia-university-fafc3474-economics-genuine": {"requiredCourses": ["Admission is to Columbia College, not by major; no specific prerequisite courses are required for transfer admission - Columbia recommends only that you take courses similar in content to courses offered in Columbia College"], "recommendedCourses": [], "source": "https://undergrad.admissions.columbia.edu/faqview?page=2"},
  "columbia-university-fafc3474-financial-economics-genuine": {"requiredCourses": ["Admission is to Columbia College, not by major; no specific prerequisite courses are required for transfer admission - Columbia recommends only that you take courses similar in content to courses offered in Columbia College"], "recommendedCourses": [], "source": "https://undergrad.admissions.columbia.edu/faqview?page=2"},
  "columbia-university-fafc3474-political-science-genuine": {"requiredCourses": ["Admission is to Columbia College, not by major; no specific prerequisite courses are required for transfer admission - Columbia recommends only that you take courses similar in content to courses offered in Columbia College"], "recommendedCourses": [], "source": "https://undergrad.admissions.columbia.edu/faqview?page=2"},
  "columbia-university-fafc3474-psychology-genuine": {"requiredCourses": ["Admission is to Columbia College, not by major; no specific prerequisite courses are required for transfer admission - Columbia recommends only that you take courses similar in content to courses offered in Columbia College"], "recommendedCourses": [], "source": "https://undergrad.admissions.columbia.edu/faqview?page=2"},
  "columbia-university-fafc3474-history-genuine": {"requiredCourses": ["Admission is to Columbia College, not by major; no specific prerequisite courses are required for transfer admission - Columbia recommends only that you take courses similar in content to courses offered in Columbia College"], "recommendedCourses": [], "source": "https://undergrad.admissions.columbia.edu/faqview?page=2"},
  "columbia-university-fafc3474-philosophy-genuine": {"requiredCourses": ["Admission is to Columbia College, not by major; no specific prerequisite courses are required for transfer admission - Columbia recommends only that you take courses similar in content to courses offered in Columbia College"], "recommendedCourses": [], "source": "https://undergrad.admissions.columbia.edu/faqview?page=2"},
  "columbia-university-fafc3474-english-genuine": {"requiredCourses": ["Admission is to Columbia College, not by major; no specific prerequisite courses are required for transfer admission - Columbia recommends only that you take courses similar in content to courses offered in Columbia College"], "recommendedCourses": [], "source": "https://undergrad.admissions.columbia.edu/faqview?page=2"},
  "columbia-university-fafc3474-sociology-genuine": {"requiredCourses": ["Admission is to Columbia College, not by major; no specific prerequisite courses are required for transfer admission - Columbia recommends only that you take courses similar in content to courses offered in Columbia College"], "recommendedCourses": [], "source": "https://undergrad.admissions.columbia.edu/faqview?page=2"},
  // UIUC majors verified 2026-12-28 against the official Transfer Handbook
  // (transferhandbook.illinois.edu): required/recommended split as published;
  // the leading line of each requiredCourses list is the GPA/admission
  // condition, and 50+ credit-hour courses are conditional requirements.
  "uiuc-766d754c-computer-science-genuine": {"requiredCourses":["Grainger: direct admission to the college/major at transfer only; students entering another UIUC college cannot later transfer into Grainger. Handbook minimum GPA 3.0 with B or better in each required/technical course, completed before the application term; Admissions GPA guideline recommends 3.5+ cumulative and technical GPA. At least one semester with 4 technical courses and 15+ credit hours before applying is expected. CS+X blended majors in other colleges are separate programs (GPA guideline 3.5, A- minimum in CS courses for some) and are not this Grainger CS major.","General Chemistry I with lab (CHEM 102/103)","Intro to Computer Science I (CS 124)","Calculus I (MATH 220/221)","Calculus II (MATH 231)","Calculus III (MATH 241)","University Physics: Mechanics (PHYS 211)","University Physics: Electricity & Magnetism (PHYS 212)","Formal coursework in at least two of Python, Java, and C++"],"recommendedCourses":["Intro to Computer Science II (CS 128)","Discrete Structures (CS 173) or Introduction to Discrete Mathematics (MATH 213)","Data Structures (CS 225)","Linear Algebra (MATH 257, 225, 415, or 416)"],"source":"https://transferhandbook.illinois.edu/eng/computer-science/"},
  "uiuc-computer-engineering-cf2e7cba": {"requiredCourses":["Grainger: direct admission to the college/major at transfer only; students entering another UIUC college cannot later transfer into Grainger. Handbook minimum GPA 3.0 with B or better in each required/technical course, completed before the application term; Admissions GPA guideline recommends 3.5+ cumulative and technical GPA. At least one semester with 4 technical courses and 15+ credit hours before applying is expected.","General Chemistry I with lab (CHEM 102/103)","Calculus I (MATH 220/221)","Calculus II (MATH 231)","Calculus III (MATH 241)","University Physics: Mechanics (PHYS 211)","University Physics: Electricity & Magnetism (PHYS 212)","One of: Intro to Computer Science I (CS 124) or Introduction to Electronics (ECE 110) / Electrical & Electronic Circuits (ECE 205)"],"recommendedCourses":["Intro to Computer Science I (CS 124)","Intro to Computer Science II (CS 128)","Introduction to Electronics (ECE 110) or Electrical & Electronic Circuits (ECE 205)","Differential Equations (MATH 285)","Linear Algebra (MATH 257 or 416)","University Physics: Thermal Physics (PHYS 213)","University Physics: Quantum Physics (PHYS 214)","Discrete Structures (CS 173)","Data Structures (CS 225)"],"source":"https://transferhandbook.illinois.edu/eng/computer-engineering/"},
  "uiuc-electrical-engineering-39a2677a": {"requiredCourses":["Grainger: direct admission to the college/major at transfer only; students entering another UIUC college cannot later transfer into Grainger. Handbook minimum GPA 3.0 with B or better in each required/technical course, completed before the application term; Admissions GPA guideline recommends 3.5+ cumulative and technical GPA. At least one semester with 4 technical courses and 15+ credit hours before applying is expected.","General Chemistry I with lab (CHEM 102/103)","Calculus I (MATH 220/221)","Calculus II (MATH 231)","Calculus III (MATH 241)","University Physics: Mechanics (PHYS 211)","University Physics: Electricity & Magnetism (PHYS 212)","One of: Intro to Computer Science I (CS 124) or Introduction to Electronics (ECE 110) / Electrical & Electronic Circuits (ECE 205)"],"recommendedCourses":["Intro to Computer Science I (CS 124)","Intro to Computer Science II (CS 128)","Discrete Structures (CS 173)","Data Structures (CS 225)","Introduction to Electronics (ECE 110) or Electrical & Electronic Circuits (ECE 205)","Differential Equations (MATH 285)","Linear Algebra (MATH 257 or 416)","University Physics: Thermal Physics (PHYS 213)","University Physics: Quantum Physics (PHYS 214)"],"source":"https://transferhandbook.illinois.edu/eng/electrical-engineering/"},
  "uiuc-mechanical-engineering-a0e6e888": {"requiredCourses":["Grainger: direct admission to the college/major at transfer only; students entering another UIUC college cannot later transfer into Grainger. Handbook minimum GPA 3.0 with B or better in each required/technical course, completed before the application term; Admissions GPA guideline recommends 3.5+ cumulative and technical GPA. At least one semester with 4 technical courses and 15+ credit hours before applying is expected.","General Chemistry I with lab (CHEM 102/103)","Calculus I (MATH 220/221)","Calculus II (MATH 231)","Calculus III (MATH 241)","University Physics: Mechanics (PHYS 211)","University Physics: Electricity & Magnetism (PHYS 212)","One of: Intro Computing: Engineering & Science (CS 101) / Intro to Computer Science I (CS 124), Engineering Graphics & Design (SE 101), or Computer-Aided Design (ME 170)"],"recommendedCourses":["Intro Computing (CS 101/124)","General Chemistry II with lab (CHEM 104/105), or University Physics III/IV (PHYS 213/214), or Molecular & Cellular Basis of Life (MCB 150)","Engineering Graphics & Design (SE 101) or Computer-Aided Design (ME 170)","Differential Equations (MATH 285/284/286/441)","Linear Algebra (MATH 257 or 416)","Thermodynamics (ME 200)","Statics (TAM 211/210)","Introductory Dynamics (TAM 212)","Intro to Solid Mechanics (TAM 251)","Electrical and Electronic Circuits (ECE 205)"],"source":"https://transferhandbook.illinois.edu/eng/mechanical-engineering/"},
  "uiuc-civil-engineering-eb3c077e": {"requiredCourses":["Grainger: direct admission to the college/major at transfer only; students entering another UIUC college cannot later transfer into Grainger. Handbook minimum GPA 3.0 with B or better in each required/technical course, completed before the application term; Admissions GPA guideline recommends 3.5+ cumulative and technical GPA. At least one semester with 4 technical courses and 15+ credit hours before applying is expected.","General Chemistry I with lab (CHEM 102/103)","General Chemistry II with lab (CHEM 104/105)","Calculus I (MATH 220/221)","Calculus II (MATH 231)","Calculus III (MATH 241)","University Physics: Mechanics (PHYS 211)","University Physics: Electricity & Magnetism (PHYS 212)","One of: Intro Computing (CS 101/124) or Engineering Graphics & Design (SE 101) / Computer-Aided Design (ME 170)"],"recommendedCourses":["Intro Computing (CS 101/124)","Engineering Graphics & Design (SE 101) or Computer-Aided Design (ME 170)","Differential Equations (MATH 285/284)","Linear Algebra (MATH 257/225/415)","University Physics: Thermal Physics (PHYS 213)","Statics (TAM 211)","Introductory Dynamics (TAM 212)","Intro to Solid Mechanics (TAM 251)"],"source":"https://transferhandbook.illinois.edu/eng/civil-engineering/"},
  "uiuc-industrial-engineering-035762ac": {"requiredCourses":["Grainger: direct admission to the college/major at transfer only; students entering another UIUC college cannot later transfer into Grainger. Handbook minimum GPA 3.0 with B or better in each required/technical course, completed before the application term; Admissions GPA guideline recommends 3.5+ cumulative and technical GPA. At least one semester with 4 technical courses and 15+ credit hours before applying is expected.","General Chemistry I with lab (CHEM 102/103)","Calculus I (MATH 220/221)","Calculus II (MATH 231)","Calculus III (MATH 241)","University Physics: Mechanics (PHYS 211)","University Physics: Electricity & Magnetism (PHYS 212)","One of: Intro Computing: Engineering & Science (CS 101) / Intro to Computer Science I (CS 124), Engineering Graphics & Design (SE 101), or Computer-Aided Design (ME 170)"],"recommendedCourses":["Intro Computing (CS 101/124)","Engineering Graphics & Design (SE 101) or Computer-Aided Design (ME 170)","Differential Equations (MATH 285/284/286)","Linear Algebra (MATH 257 or 415)","University Physics: Thermal Physics (PHYS 213)","Statics (TAM 211)","Introduction to Dynamics (TAM 212)","Intro to Solid Mechanics (TAM 251)","Introduction to Electronics (ECE 110)"],"source":"https://transferhandbook.illinois.edu/eng/industrial-engineering/"},
  "uiuc-aerospace-engineering-4844f804": {"requiredCourses":["Grainger: direct admission to the college/major at transfer only; students entering another UIUC college cannot later transfer into Grainger. Handbook minimum GPA 3.0 with B or better in each required/technical course, completed before the application term; Admissions GPA guideline recommends 3.5+ cumulative and technical GPA. At least one semester with 4 technical courses and 15+ credit hours before applying is expected.","General Chemistry I with lab (CHEM 102/103)","Calculus I (MATH 220/221)","Calculus II (MATH 231)","Calculus III (MATH 241)","University Physics: Mechanics (PHYS 211)","University Physics: Electricity & Magnetism (PHYS 212)","One of: Intro Computing: Engineering & Science (CS 101) / Intro to Computer Science I (CS 124), Engineering Graphics & Design (SE 101), or Computer-Aided Design (ME 170)"],"recommendedCourses":["Intro Computing (CS 101/124)","Engineering Graphics & Design (SE 101) or Computer-Aided Design (ME 170)","Differential Equations (MATH 285/284/286)","Linear Algebra (MATH 257/225/415)","Thermodynamics (ME 200)","Statics (TAM 211/210)","Introductory Dynamics (TAM 212)","Electrical & Electronic Circuits (ECE 205) or Introduction to Electronics (ECE 110)"],"source":"https://transferhandbook.illinois.edu/eng/aerospace-engineering/"},
  "uiuc-bioengineering-dbdfa9c3": {"requiredCourses":["Grainger: direct admission to the college/major at transfer only; students entering another UIUC college cannot later transfer into Grainger. Handbook minimum GPA 3.0 with B or better in each required/technical course, completed before the application term; Admissions GPA guideline recommends 3.5+ cumulative and technical GPA. At least one semester with 4 technical courses and 15+ credit hours before applying is expected. Minimum five semesters at UIUC required; without MCB 150 credit, expect eight semesters. UIUC major name is Bioengineering, not Biomedical Engineering.","General Chemistry I with lab (CHEM 102/103)","General Chemistry II with lab (CHEM 104/105)","Calculus I (MATH 220/221)","Calculus II (MATH 231)","Calculus III (MATH 241)","University Physics: Mechanics (PHYS 211)","University Physics: Electricity & Magnetism (PHYS 212)","One of: Intro Computing (CS 101/124) or Molecular & Cellular Basis of Life (MCB 150; MCB 150 itself required at application beginning Fall 2028)"],"recommendedCourses":["Intro Computing (CS 101/124)","Differential Equations (MATH 284/285/286)","Linear Algebra (MATH 257)","Molecular & Cellular Basis of Life (MCB 150)","Elementary Organic Chemistry I (CHEM 232) or Fundamental Organic Chemistry I (CHEM 236)"],"source":"https://transferhandbook.illinois.edu/eng/bioengineering/"},
  "uiuc-766d754c-physics-genuine": {"requiredCourses":["Grainger: direct admission to the college/major at transfer only; students entering another UIUC college cannot later transfer into Grainger. Handbook minimum GPA 3.0 with B or better in each required/technical course, completed before the application term; Admissions GPA guideline recommends 3.5+ cumulative and technical GPA. At least one semester with 4 technical courses and 15+ credit hours before applying is expected. Physics is housed in Grainger College of Engineering in the Transfer Handbook.","General Chemistry I with lab (CHEM 102/103)","Intro Computing: Engineering & Science (CS 101) or Intro to Computer Science I (CS 124)","Calculus I (MATH 220/221)","Calculus II (MATH 231)","Calculus III (MATH 241)","University Physics: Mechanics (PHYS 211)","University Physics: Electricity & Magnetism (PHYS 212)"],"recommendedCourses":["Differential Equations (MATH 285/284)","Linear Algebra (MATH 257/415/416)","University Physics: Thermal Physics (PHYS 213)","University Physics: Quantum Physics (PHYS 214)"],"source":"https://transferhandbook.illinois.edu/eng/physics/"},
  "uiuc-chemical-engineering-las-not-grainger-3ba81050": {"requiredCourses":["Chemical Engineering at UIUC is in the College of Liberal Arts & Sciences, not Grainger. Minimum GPA 3.2. Junior transfers typically need five to six semesters at UIUC.","General Chemistry I with lab (CHEM 102/103) or Accelerated Chemistry I with lab (CHEM 202/203)","General Chemistry II with lab (CHEM 104/105) or Accelerated Chemistry II with lab (CHEM 204/205)","Calculus I (MATH 220)","Calculus II (MATH 231)","University Physics: Mechanics (PHYS 211)","Calculus III (MATH 241) - required only if applying with 50+ transferable credit hours","University Physics: Electricity & Magnetism (PHYS 212) - required only if applying with 50+ transferable credit hours"],"recommendedCourses":["Fundamental Organic Chemistry I (CHEM 236)","Structure and Synthesis (CHEM 237)","Fundamental Organic Chemistry II (CHEM 436)","Intro Computing: Engineering & Science (CS 101)","Differential Equations (MATH 285)","Applied Linear Algebra (MATH 415)","University Physics: Quantum Physics (PHYS 214)","English Composition I"],"source":"https://transferhandbook.illinois.edu/las/chemical-engineering/"},
  "uiuc-766d754c-finance-genuine": {"requiredCourses":["Gies: fall entry only, direct admission to Gies required; cannot enter another UIUC program and later transfer into Gies. Minimum GPA 3.5 (Fall 2026 admitted average 3.84); B or higher in each required course, at least two required courses completed before applying.","Microeconomic Principles (ECON 102)","Macroeconomic Principles (ECON 103)","One of: Preparation for Calculus (MATH 115), Calculus I (MATH 220/221), Calculus II (MATH 231), Calculus for Business I (MATH 234), or Statistics (STAT 100)","English Composition I (Composition I)","Intro Computing (CS 105, CS 101, or CS 124) or Data Science Discovery (STAT 107)","Language other than English through level 3 (high school or college)","Accounting & Accountancy I (ACCY 201) - required only if applying with 50+ transferable credit hours","Accounting & Accountancy II (ACCY 202) - required only if applying with 50+ transferable credit hours"],"recommendedCourses":["Public Speaking (CMN 101)"],"source":"https://transferhandbook.illinois.edu/bus/finance/"},
  "uiuc-766d754c-accounting-genuine": {"requiredCourses":["Gies: fall entry only, direct admission to Gies required; cannot enter another UIUC program and later transfer into Gies. Minimum GPA 3.5 (Fall 2026 admitted average 3.84); B or higher in each required course, at least two required courses completed before applying. Official major name is Accountancy.","Microeconomic Principles (ECON 102)","Macroeconomic Principles (ECON 103)","One of: Preparation for Calculus (MATH 115), Calculus I (MATH 220/221), Calculus II (MATH 231), Calculus for Business I (MATH 234), or Statistics (STAT 100)","English Composition I (Composition I)","Intro Computing (CS 105, CS 101, or CS 124) or Data Science Discovery (STAT 107)","Language other than English through level 3 (high school or college)","Accounting & Accountancy I (ACCY 201) - required only if applying with 50+ transferable credit hours","Accounting & Accountancy II (ACCY 202) - required only if applying with 50+ transferable credit hours"],"recommendedCourses":["Public Speaking (CMN 101)"],"source":"https://transferhandbook.illinois.edu/bus/accountancy/"},
  "uiuc-766d754c-marketing-genuine": {"requiredCourses":["Gies: fall entry only, direct admission to Gies required; cannot enter another UIUC program and later transfer into Gies. Minimum GPA 3.5 (Fall 2026 admitted average 3.84); B or higher in each required course, at least two required courses completed before applying.","Microeconomic Principles (ECON 102)","Macroeconomic Principles (ECON 103)","One of: Preparation for Calculus (MATH 115), Calculus I (MATH 220/221), Calculus II (MATH 231), Calculus for Business I (MATH 234), or Statistics (STAT 100)","English Composition I (Composition I)","Intro Computing (CS 105, CS 101, or CS 124) or Data Science Discovery (STAT 107)","Language other than English through level 3 (high school or college)","Accounting & Accountancy I (ACCY 201) - required only if applying with 50+ transferable credit hours","Accounting & Accountancy II (ACCY 202) - required only if applying with 50+ transferable credit hours"],"recommendedCourses":["Public Speaking (CMN 101)"],"source":"https://transferhandbook.illinois.edu/bus/marketing/"},
  "uiuc-766d754c-management-genuine": {"requiredCourses":["Gies: fall entry only, direct admission to Gies required; cannot enter another UIUC program and later transfer into Gies. Minimum GPA 3.5 (Fall 2026 admitted average 3.84); B or higher in each required course, at least two required courses completed before applying.","Microeconomic Principles (ECON 102)","Macroeconomic Principles (ECON 103)","One of: Preparation for Calculus (MATH 115), Calculus I (MATH 220/221), Calculus II (MATH 231), Calculus for Business I (MATH 234), or Statistics (STAT 100)","English Composition I (Composition I)","Intro Computing (CS 105, CS 101, or CS 124) or Data Science Discovery (STAT 107)","Language other than English through level 3 (high school or college)","Accounting & Accountancy I (ACCY 201) - required only if applying with 50+ transferable credit hours","Accounting & Accountancy II (ACCY 202) - required only if applying with 50+ transferable credit hours"],"recommendedCourses":["Public Speaking (CMN 101)"],"source":"https://transferhandbook.illinois.edu/bus/management/"},
  "uiuc-766d754c-economics-genuine": {"requiredCourses":["Minimum GPA 2.7. In-progress courses do not satisfy the required list. MATH 234 does not substitute for MATH 220.","Microeconomic Principles (ECON 102, minimum grade B, completed before applying)","Macroeconomic Principles (ECON 103, minimum grade B, completed before applying)","Calculus I (MATH 220, minimum grade C, completed before applying)"],"recommendedCourses":["Economic Statistics I (ECON 202)","Economic Statistics II (ECON 203)","Calculus II (MATH 231)","English Composition I"],"source":"https://transferhandbook.illinois.edu/las/economics/"},
  "uiuc-766d754c-psychology-genuine": {"requiredCourses":["Minimum GPA 3.0.","Intro Psychology (PSYC 100)","English Composition I","Intro to Statistics (PSYC 235, STAT 100, or ECON 202)","Two additional transferable psychology courses - required only if applying with 50+ transferable credit hours"],"recommendedCourses":["One additional transferable psychology course (if applying with fewer than 50 transferable credit hours)"],"source":"https://transferhandbook.illinois.edu/las/psychology/"},
  "uiuc-766d754c-chemistry-genuine": {"requiredCourses":["Minimum GPA 2.7. Sciences and Letters vs Specialized (ACS) curriculum; accelerated chemistry sequence CHEM 202-205 may substitute. Recommended list is strongest for 50+ hour applicants.","General Chemistry I with lab (CHEM 102/103)","General Chemistry II with lab (CHEM 104/105)","Calculus I (MATH 220)","Calculus II (MATH 231)","English Composition I"],"recommendedCourses":["Calculus III (MATH 241)","Organic Chemistry I with lab (CHEM 232/233 or CHEM 236/237)","Organic Chemistry II (CHEM 332 or 436)","University Physics: Mechanics (PHYS 211) - Specialized Curriculum, 50+ hours","University Physics: Electricity & Magnetism (PHYS 212) - Specialized Curriculum, 50+ hours"],"source":"https://transferhandbook.illinois.edu/las/chemistry/"},
  "uiuc-766d754c-biochemistry-genuine": {"requiredCourses":["Minimum GPA 3.20 overall and 3.20 technical (biology, chemistry, math, physics). Junior transfers should expect six semesters at UIUC.","General Chemistry I with lab (CHEM 102/103)","General Chemistry II with lab (CHEM 104/105)","Calculus I (MATH 220)","Molecular & Cellular Basis of Life (MCB 150)","Organic Chemistry I (CHEM 236/237 or CHEM 232/233) - required only if applying with 50+ transferable credit hours","Calculus II (MATH 231) - required only if applying with 50+ transferable credit hours"],"recommendedCourses":["Calculus III (MATH 241)","University Physics: Mechanics (PHYS 211)","English Composition I","Two-semester introductory biology sequence for majors"],"source":"https://transferhandbook.illinois.edu/las/biochemistry/"},
  "uiuc-766d754c-mathematics-genuine": {"requiredCourses":["Minimum GPA 2.7 overall and 3.00 on all transfer mathematics coursework. Shared handbook page with Actuarial Science.","Calculus I (MATH 220)","Calculus II (MATH 231)","Calculus III (MATH 241) - required only if applying with 50+ transferable credit hours","Intro Computing (CS 101 or CS 124) - required only if applying with 50+ transferable credit hours"],"recommendedCourses":["Microeconomic Principles (ECON 102)","Macroeconomic Principles (ECON 103)","Intro Computing (CS 101 or CS 124) - if applying with fewer than 50 transferable credit hours"],"source":"https://transferhandbook.illinois.edu/las/mathematics-actuarial-science/"},
  "uiuc-766d754c-statistics-genuine": {"requiredCourses":["Minimum GPA 2.7 overall and 3.0 on all transfer mathematics coursework. STAT 100 does not satisfy major degree requirements.","Calculus I (MATH 220)","Calculus II (MATH 231)","Calculus III (MATH 241) - required only if applying with 50+ transferable credit hours"],"recommendedCourses":["Linear Algebra (MATH 257 or MATH 415)","English Composition I","Introductory statistics course"],"source":"https://transferhandbook.illinois.edu/las/statistics/"},
  "uiuc-766d754c-political-science-genuine": {"requiredCourses":["LAS Open Access major: minimum GPA 2.7 and clear interest shown in application essay; no major-specific required transfer courses are listed in the Transfer Handbook."],"recommendedCourses":[],"source":"https://transferhandbook.illinois.edu/las/open-majors/"},
  "uiuc-766d754c-communications-genuine": {"requiredCourses":["LAS Open Access major: minimum GPA 2.7 and clear interest shown in application essay; no major-specific required transfer courses are listed in the Transfer Handbook. Official major name is Communication (singular), in LAS - not a College of Media major."],"recommendedCourses":[],"source":"https://transferhandbook.illinois.edu/las/open-majors/"},
  "uiuc-766d754c-public-health-genuine": {"requiredCourses":["College of Applied Health Sciences. Minimum GPA 3.0 if applying with fewer than 45 graded transferable hours, 2.8 if more than 45. No required transfer courses listed; pre-health coursework recommendations are separate and not admission requirements."],"recommendedCourses":["Introduction to Public Health (HK 111)","English Composition I","Language other than English","General Education progress"],"source":"https://transferhandbook.illinois.edu/ahs/community-health/"},
  // UT Austin majors verified 2026-12-29 (admissions.utexas.edu/explore/colleges-degrees:
  // college-level selection with college/major prerequisite rules; Cockrell fall only,
  // McCombs unspecified business with five indicator courses, CNS Calculus I + six hours,
  // Economics has no official external-transfer prerequisite courses).
  "university-of-texas-at-austin-ed8d09cf-computer-science-genuine": {"requiredCourses":["Transfer condition — minimum 24 semester hours of transferable coursework. College of Natural Sciences transfer applicants must submit proof of credit or in-progress work for the equivalent of UT M 408K, M 408C or M 408N plus six credit hours of first-year mathematics and science coursework. Computer Science transfer admission is offered for the fall semester only. UT Austin transfer applicants generally need 24 semester hours of required transferable coursework.","Calculus I (UT M 408K, M 408C or M 408N equivalent)"],"recommendedCourses":["Calculus II","Introduction to Computer Science / Programming I","Discrete Mathematics","General Chemistry I or Biology I or University Physics I"],"source":"https://admissions.utexas.edu/explore/colleges-degrees"},
  "university-of-texas-at-austin-ed8d09cf-physics-genuine": {"requiredCourses":["Transfer condition — minimum 24 semester hours of transferable coursework. College of Natural Sciences transfer applicants must submit proof of credit or in-progress work for the equivalent of UT M 408K, M 408C or M 408N plus six credit hours of first-year mathematics and science coursework. UT Austin transfer applicants generally need 24 semester hours of required transferable coursework.","Calculus I (UT M 408K, M 408C or M 408N equivalent)"],"recommendedCourses":["Calculus II","Calculus III / Multivariable Calculus","University Physics I with Laboratory","University Physics II with Laboratory"],"source":"https://admissions.utexas.edu/explore/colleges-degrees"},
  "university-of-texas-at-austin-ed8d09cf-chemistry-genuine": {"requiredCourses":["Transfer condition — minimum 24 semester hours of transferable coursework. College of Natural Sciences transfer applicants must submit proof of credit or in-progress work for the equivalent of UT M 408K, M 408C or M 408N plus six credit hours of first-year mathematics and science coursework. UT Austin transfer applicants generally need 24 semester hours of required transferable coursework.","Calculus I (UT M 408K, M 408C or M 408N equivalent)"],"recommendedCourses":["Calculus II","General Chemistry I with Laboratory","General Chemistry II with Laboratory","University Physics I with Laboratory"],"source":"https://admissions.utexas.edu/explore/colleges-degrees"},
  "university-of-texas-at-austin-mechanical-engineering-09a7bda0": {"requiredCourses":["Transfer condition — minimum 24 semester hours of transferable coursework. Cockrell School of Engineering admits external transfers for the fall semester only, to a specific major. Applicants must submit proof of credit or in-progress work for the equivalent of UT M 408D, M 408L or M 408M, PHY 303K and the PHY 103M lab, and must also complete four technical courses in total (math, physics, chemistry, biology, geology, computer science or engineering); the listed prerequisites may count toward those four. UT Austin transfer applicants generally need 24 semester hours of required transferable coursework.","Calculus II or Sequences, Series and Multivariable Calculus (UT M 408L, M 408D or M 408M equivalent)","University Physics I (UT PHY 303K equivalent)","University Physics I Laboratory (UT PHY 103M equivalent)"],"recommendedCourses":["Calculus III / Multivariable Calculus","University Physics II with Laboratory","General Chemistry I with Laboratory","Statics"],"source":"https://admissions.utexas.edu/explore/colleges-degrees"},
  "university-of-texas-at-austin-chemical-engineering-8b9ee702": {"requiredCourses":["Transfer condition — minimum 24 semester hours of transferable coursework. Cockrell School of Engineering admits external transfers for the fall semester only, to a specific major. Applicants must submit proof of credit or in-progress work for the equivalent of UT M 408D, M 408L or M 408M, PHY 303K and the PHY 103M lab, and must also complete four technical courses in total (math, physics, chemistry, biology, geology, computer science or engineering); the listed prerequisites may count toward those four. UT Austin transfer applicants generally need 24 semester hours of required transferable coursework.","Calculus II or Sequences, Series and Multivariable Calculus (UT M 408L, M 408D or M 408M equivalent)","University Physics I (UT PHY 303K equivalent)","University Physics I Laboratory (UT PHY 103M equivalent)"],"recommendedCourses":["Calculus III / Multivariable Calculus","University Physics II with Laboratory","General Chemistry I with Laboratory","General Chemistry II with Laboratory"],"source":"https://admissions.utexas.edu/explore/colleges-degrees"},
  "university-of-texas-at-austin-civil-engineering-2ec63e81": {"requiredCourses":["Transfer condition — minimum 24 semester hours of transferable coursework. Cockrell School of Engineering admits external transfers for the fall semester only, to a specific major. Applicants must submit proof of credit or in-progress work for the equivalent of UT M 408D, M 408L or M 408M, PHY 303K and the PHY 103M lab, and must also complete four technical courses in total (math, physics, chemistry, biology, geology, computer science or engineering); the listed prerequisites may count toward those four. UT Austin transfer applicants generally need 24 semester hours of required transferable coursework.","Calculus II or Sequences, Series and Multivariable Calculus (UT M 408L, M 408D or M 408M equivalent)","University Physics I (UT PHY 303K equivalent)","University Physics I Laboratory (UT PHY 103M equivalent)"],"recommendedCourses":["Calculus III / Multivariable Calculus","University Physics II with Laboratory","General Chemistry I with Laboratory","Statics"],"source":"https://admissions.utexas.edu/explore/colleges-degrees"},
  "university-of-texas-at-austin-biomedical-engineering-77ff8307": {"requiredCourses":["Transfer condition — minimum 24 semester hours of transferable coursework. Cockrell School of Engineering admits external transfers for the fall semester only, to a specific major. Applicants must submit proof of credit or in-progress work for the equivalent of UT M 408D, M 408L or M 408M, PHY 303K and the PHY 103M lab, and must also complete four technical courses in total (math, physics, chemistry, biology, geology, computer science or engineering); the listed prerequisites may count toward those four. UT Austin transfer applicants generally need 24 semester hours of required transferable coursework.","Calculus II or Sequences, Series and Multivariable Calculus (UT M 408L, M 408D or M 408M equivalent)","University Physics I (UT PHY 303K equivalent)","University Physics I Laboratory (UT PHY 103M equivalent)"],"recommendedCourses":["Calculus III / Multivariable Calculus","University Physics II with Laboratory","General Chemistry I with Laboratory","Biology I with Laboratory","General Chemistry II with Laboratory"],"source":"https://admissions.utexas.edu/explore/colleges-degrees"},
  "university-of-texas-at-austin-aerospace-engineering-55aa0ca1": {"requiredCourses":["Transfer condition — minimum 24 semester hours of transferable coursework. Cockrell School of Engineering admits external transfers for the fall semester only, to a specific major. Applicants must submit proof of credit or in-progress work for the equivalent of UT M 408D, M 408L or M 408M, PHY 303K and the PHY 103M lab, and must also complete four technical courses in total (math, physics, chemistry, biology, geology, computer science or engineering); the listed prerequisites may count toward those four. UT Austin transfer applicants generally need 24 semester hours of required transferable coursework.","Calculus II or Sequences, Series and Multivariable Calculus (UT M 408L, M 408D or M 408M equivalent)","University Physics I (UT PHY 303K equivalent)","University Physics I Laboratory (UT PHY 103M equivalent)"],"recommendedCourses":["Calculus III / Multivariable Calculus","University Physics II with Laboratory","General Chemistry I with Laboratory","Statics"],"source":"https://admissions.utexas.edu/explore/colleges-degrees"},
  "university-of-texas-at-austin-environmental-engineering-862ab928": {"requiredCourses":["Transfer condition — minimum 24 semester hours of transferable coursework. Cockrell School of Engineering admits external transfers for the fall semester only, to a specific major. Applicants must submit proof of credit or in-progress work for the equivalent of UT M 408D, M 408L or M 408M, PHY 303K and the PHY 103M lab, and must also complete four technical courses in total (math, physics, chemistry, biology, geology, computer science or engineering); the listed prerequisites may count toward those four. UT Austin transfer applicants generally need 24 semester hours of required transferable coursework.","Calculus II or Sequences, Series and Multivariable Calculus (UT M 408L, M 408D or M 408M equivalent)","University Physics I (UT PHY 303K equivalent)","University Physics I Laboratory (UT PHY 103M equivalent)"],"recommendedCourses":["Calculus III / Multivariable Calculus","University Physics II with Laboratory","General Chemistry I with Laboratory","General Chemistry II with Laboratory"],"source":"https://admissions.utexas.edu/explore/colleges-degrees"},
  "university-of-texas-at-austin-architectural-engineering-4114bbd4": {"requiredCourses":["Transfer condition — minimum 24 semester hours of transferable coursework. Cockrell School of Engineering admits external transfers for the fall semester only, to a specific major. Applicants must submit proof of credit or in-progress work for the equivalent of UT M 408D, M 408L or M 408M, PHY 303K and the PHY 103M lab, and must also complete four technical courses in total (math, physics, chemistry, biology, geology, computer science or engineering); the listed prerequisites may count toward those four. UT Austin transfer applicants generally need 24 semester hours of required transferable coursework.","Calculus II or Sequences, Series and Multivariable Calculus (UT M 408L, M 408D or M 408M equivalent)","University Physics I (UT PHY 303K equivalent)","University Physics I Laboratory (UT PHY 103M equivalent)"],"recommendedCourses":["Calculus III / Multivariable Calculus","University Physics II with Laboratory","General Chemistry I with Laboratory","Statics"],"source":"https://admissions.utexas.edu/explore/colleges-degrees"},
  "university-of-texas-at-austin-computational-engineering-b9584233": {"requiredCourses":["Transfer condition — minimum 24 semester hours of transferable coursework. Cockrell School of Engineering admits external transfers for the fall semester only, to a specific major. Applicants must submit proof of credit or in-progress work for the equivalent of UT M 408D, M 408L or M 408M, PHY 303K and the PHY 103M lab, and must also complete four technical courses in total (math, physics, chemistry, biology, geology, computer science or engineering); the listed prerequisites may count toward those four. UT Austin transfer applicants generally need 24 semester hours of required transferable coursework.","Calculus II or Sequences, Series and Multivariable Calculus (UT M 408L, M 408D or M 408M equivalent)","University Physics I (UT PHY 303K equivalent)","University Physics I Laboratory (UT PHY 103M equivalent)"],"recommendedCourses":["Calculus III / Multivariable Calculus","University Physics II with Laboratory","General Chemistry I with Laboratory","Introduction to Computer Science / Programming I"],"source":"https://admissions.utexas.edu/explore/colleges-degrees"},
  "university-of-texas-at-austin-electrical-computer-engineering-17058445": {"requiredCourses":["Transfer condition — minimum 24 semester hours of transferable coursework. Cockrell School of Engineering admits external transfers for the fall semester only, to a specific major. Applicants must submit proof of credit or in-progress work for the equivalent of UT M 408D, M 408L or M 408M, PHY 303K and the PHY 103M lab, and must also complete four technical courses in total (math, physics, chemistry, biology, geology, computer science or engineering); the listed prerequisites may count toward those four. UT Austin transfer applicants generally need 24 semester hours of required transferable coursework.","Calculus II or Sequences, Series and Multivariable Calculus (UT M 408L, M 408D or M 408M equivalent)","University Physics I (UT PHY 303K equivalent)","University Physics I Laboratory (UT PHY 103M equivalent)"],"recommendedCourses":["Calculus III / Multivariable Calculus","University Physics II with Laboratory","General Chemistry I with Laboratory","Introduction to Computer Science / Programming I"],"source":"https://admissions.utexas.edu/explore/colleges-degrees"},
  "university-of-texas-at-austin-geosystems-engineering-dd2edee4": {"requiredCourses":["Transfer condition — minimum 24 semester hours of transferable coursework. Cockrell School of Engineering admits external transfers for the fall semester only, to a specific major. Applicants must submit proof of credit or in-progress work for the equivalent of UT M 408D, M 408L or M 408M, PHY 303K and the PHY 103M lab, and must also complete four technical courses in total (math, physics, chemistry, biology, geology, computer science or engineering); the listed prerequisites may count toward those four. UT Austin transfer applicants generally need 24 semester hours of required transferable coursework.","Calculus II or Sequences, Series and Multivariable Calculus (UT M 408L, M 408D or M 408M equivalent)","University Physics I (UT PHY 303K equivalent)","University Physics I Laboratory (UT PHY 103M equivalent)"],"recommendedCourses":["Calculus III / Multivariable Calculus","University Physics II with Laboratory","General Chemistry I with Laboratory","General Chemistry II with Laboratory","Introduction to Geology"],"source":"https://admissions.utexas.edu/explore/colleges-degrees"},
  "university-of-texas-at-austin-petroleum-engineering-ee1e984d": {"requiredCourses":["Transfer condition — minimum 24 semester hours of transferable coursework. Cockrell School of Engineering admits external transfers for the fall semester only, to a specific major. Applicants must submit proof of credit or in-progress work for the equivalent of UT M 408D, M 408L or M 408M, PHY 303K and the PHY 103M lab, and must also complete four technical courses in total (math, physics, chemistry, biology, geology, computer science or engineering); the listed prerequisites may count toward those four. UT Austin transfer applicants generally need 24 semester hours of required transferable coursework.","Calculus II or Sequences, Series and Multivariable Calculus (UT M 408L, M 408D or M 408M equivalent)","University Physics I (UT PHY 303K equivalent)","University Physics I Laboratory (UT PHY 103M equivalent)"],"recommendedCourses":["Calculus III / Multivariable Calculus","University Physics II with Laboratory","General Chemistry I with Laboratory","General Chemistry II with Laboratory","Introduction to Geology"],"source":"https://admissions.utexas.edu/explore/colleges-degrees"},
  "university-of-texas-at-austin-ed8d09cf-business-administration-genuine": {"requiredCourses":["Transfer condition — minimum 24 semester hours of transferable coursework. McCombs School of Business offers transfer admission for the fall semester only. All applicants apply as unspecified business and select a specific undergraduate major (such as Finance, Accounting, Marketing or Management) only after enrolling, so there is no direct transfer admission to an individual business major. Applicants must submit proof of credit or in-progress work for the five business indicator courses listed as required. UT Austin transfer applicants generally need 24 semester hours of required transferable coursework.","Calculus I (UT M 408K/308K, M 408C or M 403K/303K equivalent)","Calculus II (UT M 408L/308L, M 408D or M 303L equivalent)","Microeconomics (UT ECO 304K equivalent)","Macroeconomics (UT ECO 304L equivalent)","Rhetoric and Writing (UT RHE 306 equivalent)"],"recommendedCourses":["Financial Accounting","Business Statistics"],"source":"https://admissions.utexas.edu/explore/colleges-degrees"},
  "university-of-texas-at-austin-ed8d09cf-economics-genuine": {"requiredCourses":["Transfer condition — minimum 24 semester hours of transferable coursework. UT Austin does not publish required prerequisite courses for external transfer admission to Economics in the College of Liberal Arts; the recommended courses are the foundational degree courses, not admission requirements. Economics is a restricted major for students already enrolled at UT Austin who later seek to change into it, which is a separate internal process. UT Austin transfer applicants generally need 24 semester hours of required transferable coursework."],"recommendedCourses":["Microeconomics (UT ECO 304K equivalent)","Macroeconomics (UT ECO 304L equivalent)","Calculus I","Calculus II"],"source":"https://admissions.utexas.edu/explore/colleges-degrees"},
  // Purdue majors verified 2026-12-29 (admissions.purdue.edu major pages, Engineering
  // Transfer Criteria, CS department FAQ: Computer Science, Data Science and Nursing are
  // closed to external transfer students; Mechanical and Aeronautical & Astronautical
  // are articulation-pathway/regional-campus only).
  "purdue-computer-engineering-cc07f69a": {"requiredCourses":["Minimum 3.0 GPA. At least 24 credits of college coursework (excluding dual enrollment and AP/IB credit) must be completed before applying, and required courses cannot be in progress at application. Admission is space-available; check the Closed Programs page before applying. Another physics or mathematics course may be substituted for Chemistry I.","Calculus I","Calculus II","Calculus-based Chemistry","Calculus-based Physics","Advanced course in mathematics, chemistry, or physics","English composition or speech"],"recommendedCourses":["Speech","Humanities","Transforming Ideas to Innovations I (ENGR 13100 equivalent)","Transforming Ideas to Innovations II (ENGR 13200 equivalent)"],"source":"https://admissions.purdue.edu/become-student/transfer/engineering-transfer-criteria/"},
  "purdue-electrical-engineering-c1e4c63e": {"requiredCourses":["Minimum 3.0 GPA. At least 24 credits of college coursework (excluding dual enrollment and AP/IB credit) must be completed before applying, and required courses cannot be in progress at application. Admission is space-available; check the Closed Programs page before applying. Another physics or mathematics course may be substituted for Chemistry I.","Calculus I","Calculus II","Calculus-based Chemistry","Calculus-based Physics","Advanced course in mathematics, chemistry, or physics","English composition or speech"],"recommendedCourses":["Speech","Humanities","Transforming Ideas to Innovations I (ENGR 13100 equivalent)","Transforming Ideas to Innovations II (ENGR 13200 equivalent)"],"source":"https://admissions.purdue.edu/become-student/transfer/engineering-transfer-criteria/"},
  "purdue-mechanical-engineering-1df32b1f": {"requiredCourses":["Minimum 3.0 GPA. At least 24 credits of college coursework (excluding dual enrollment and AP/IB credit) must be completed before applying, and required courses cannot be in progress at application. Admission is space-available; check the Closed Programs page before applying. At West Lafayette, transfer into Mechanical Engineering is open only to articulation pathway programs and Purdue regional campus transfers due to space constraints.","Calculus I","Calculus II","Calculus-based Chemistry","Calculus-based Physics","Advanced course in mathematics, chemistry, or physics","English composition or speech"],"recommendedCourses":["Speech","Humanities","Transforming Ideas to Innovations I (ENGR 13100 equivalent)","Transforming Ideas to Innovations II (ENGR 13200 equivalent)"],"source":"https://admissions.purdue.edu/become-student/transfer/engineering-transfer-criteria/"},
  "purdue-civil-engineering-5dba6549": {"requiredCourses":["Minimum 3.0 GPA. At least 24 credits of college coursework (excluding dual enrollment and AP/IB credit) must be completed before applying, and required courses cannot be in progress at application. Admission is space-available; check the Closed Programs page before applying.","Calculus I","Calculus II","Calculus-based Chemistry","Calculus-based Physics","Advanced course in mathematics, chemistry, or physics","English composition or speech"],"recommendedCourses":["Speech","Humanities","Transforming Ideas to Innovations I (ENGR 13100 equivalent)","Transforming Ideas to Innovations II (ENGR 13200 equivalent)"],"source":"https://admissions.purdue.edu/become-student/transfer/engineering-transfer-criteria/"},
  "purdue-chemical-engineering-0475db29": {"requiredCourses":["Minimum 3.0 GPA. At least 24 credits of college coursework (excluding dual enrollment and AP/IB credit) must be completed before applying, and required courses cannot be in progress at application. Admission is space-available; check the Closed Programs page before applying. The required advanced course must be Chemistry II.","Calculus I","Calculus II","Calculus-based Chemistry I","Calculus-based Physics","Chemistry II","English composition or speech"],"recommendedCourses":["Speech","Humanities","Transforming Ideas to Innovations I (ENGR 13100 equivalent)","Transforming Ideas to Innovations II (ENGR 13200 equivalent)"],"source":"https://admissions.purdue.edu/become-student/transfer/engineering-transfer-criteria/"},
  "purdue-biomedical-engineering-28ed02c4": {"requiredCourses":["Minimum 3.0 GPA. At least 24 credits of college coursework (excluding dual enrollment and AP/IB credit) must be completed before applying, and required courses cannot be in progress at application. Admission is space-available; check the Closed Programs page before applying. The advanced course must be at least one of Chemistry II, CS 15900, CS 18000, or CS 17600 equivalents.","Calculus I","Calculus II","Calculus-based Chemistry","Calculus-based Physics","Chemistry II or introductory computer science (CS 15900/18000/17600 equivalent)","English composition or speech"],"recommendedCourses":["Speech","Humanities","Transforming Ideas to Innovations I (ENGR 13100 equivalent)","Transforming Ideas to Innovations II (ENGR 13200 equivalent)"],"source":"https://admissions.purdue.edu/become-student/transfer/engineering-transfer-criteria/"},
  "purdue-industrial-engineering-38513b12": {"requiredCourses":["Minimum 3.0 GPA. At least 24 credits of college coursework (excluding dual enrollment and AP/IB credit) must be completed before applying, and required courses cannot be in progress at application. Admission is space-available; check the Closed Programs page before applying.","Calculus I","Calculus II","Calculus-based Chemistry","Calculus-based Physics","Advanced course in mathematics, chemistry, or physics","English composition or speech"],"recommendedCourses":["Speech","Humanities","Transforming Ideas to Innovations I (ENGR 13100 equivalent)","Transforming Ideas to Innovations II (ENGR 13200 equivalent)"],"source":"https://admissions.purdue.edu/become-student/transfer/engineering-transfer-criteria/"},
  "purdue-aeronautical-astronautical-engineering-221c2b73": {"requiredCourses":["Minimum 3.0 GPA. At least 24 credits of college coursework (excluding dual enrollment and AP/IB credit) must be completed before applying, and required courses cannot be in progress at application. Admission is space-available; check the Closed Programs page before applying. Aeronautical and Astronautical Engineering is available to articulation pathway programs and Purdue regional campus transfers only.","Calculus I","Calculus II","Calculus-based Chemistry","Calculus-based Physics","Advanced course in mathematics, chemistry, or physics","English composition or speech"],"recommendedCourses":["Speech","Humanities","Transforming Ideas to Innovations I (ENGR 13100 equivalent)","Transforming Ideas to Innovations II (ENGR 13200 equivalent)"],"source":"https://admissions.purdue.edu/become-student/transfer/engineering-transfer-criteria/"},
  "purdue-agricultural-engineering-7dde821e": {"requiredCourses":["Minimum 3.0 GPA. At least 24 credits of college coursework (excluding dual enrollment and AP/IB credit) must be completed before applying, and required courses cannot be in progress at application. Admission is space-available; check the Closed Programs page before applying. Apply through the College of Agriculture.","Calculus I","Calculus II","Calculus-based Chemistry","Calculus-based Physics","Advanced course in mathematics, chemistry, or physics","English composition or speech"],"recommendedCourses":["Speech","Humanities","Transforming Ideas to Innovations I (ENGR 13100 equivalent)","Transforming Ideas to Innovations II (ENGR 13200 equivalent)","Introductory computer science (CS 15900/17600/17700 equivalent)"],"source":"https://admissions.purdue.edu/become-student/transfer/engineering-transfer-criteria/"},
  "purdue-biological-engineering-0e3b3cc4": {"requiredCourses":["Minimum 3.0 GPA. At least 24 credits of college coursework (excluding dual enrollment and AP/IB credit) must be completed before applying, and required courses cannot be in progress at application. Admission is space-available; check the Closed Programs page before applying. Apply through the College of Agriculture. The required advanced course must be Chemistry II.","Calculus I","Calculus II","Calculus-based Chemistry I","Calculus-based Physics","Chemistry II","English composition or speech"],"recommendedCourses":["Speech","Humanities","Transforming Ideas to Innovations I (ENGR 13100 equivalent)","Transforming Ideas to Innovations II (ENGR 13200 equivalent)"],"source":"https://admissions.purdue.edu/become-student/transfer/engineering-transfer-criteria/"},
  "purdue-construction-engineering-management-cem-66fedec7": {"requiredCourses":["Minimum 3.0 GPA. At least 24 credits of college coursework (excluding dual enrollment and AP/IB credit) must be completed before applying, and required courses cannot be in progress at application. Admission is space-available; check the Closed Programs page before applying. CEM requires three summer internships or equivalent experience; contact the CEM office about qualifying experience.","Calculus I","Calculus II","Calculus-based Chemistry","Calculus-based Physics","Advanced course in mathematics, chemistry, or physics","English composition or speech"],"recommendedCourses":["Speech","Humanities","Transforming Ideas to Innovations I (ENGR 13100 equivalent)","Transforming Ideas to Innovations II (ENGR 13200 equivalent)"],"source":"https://admissions.purdue.edu/become-student/transfer/engineering-transfer-criteria/"},
  "purdue-environmental-ecological-engineering-0796a8c5": {"requiredCourses":["Minimum 3.0 GPA. At least 24 credits of college coursework (excluding dual enrollment and AP/IB credit) must be completed before applying, and required courses cannot be in progress at application. Admission is space-available; check the Closed Programs page before applying. The required advanced course must be Chemistry II.","Calculus I","Calculus II","Calculus-based Chemistry I","Calculus-based Physics","Chemistry II","English composition or speech"],"recommendedCourses":["Speech","Humanities","Transforming Ideas to Innovations I (ENGR 13100 equivalent)","Transforming Ideas to Innovations II (ENGR 13200 equivalent)"],"source":"https://admissions.purdue.edu/become-student/transfer/engineering-transfer-criteria/"},
  "purdue-environmental-natural-resources-engineering-bf7bf6b4": {"requiredCourses":["Minimum 3.0 GPA. At least 24 credits of college coursework (excluding dual enrollment and AP/IB credit) must be completed before applying, and required courses cannot be in progress at application. Admission is space-available; check the Closed Programs page before applying. Apply through the College of Agriculture.","Calculus I","Calculus II","Calculus-based Chemistry","Calculus-based Physics","Advanced course in mathematics, chemistry, or physics","English composition or speech"],"recommendedCourses":["Speech","Humanities","Transforming Ideas to Innovations I (ENGR 13100 equivalent)","Transforming Ideas to Innovations II (ENGR 13200 equivalent)","Chemistry II or introductory computer science (CS 15900/17600/17700 equivalent)"],"source":"https://admissions.purdue.edu/become-student/transfer/engineering-transfer-criteria/"},
  "purdue-interdisciplinary-engineering-ides-4f0de6bf": {"requiredCourses":["Minimum 3.0 GPA. At least 24 credits of college coursework (excluding dual enrollment and AP/IB credit) must be completed before applying, and required courses cannot be in progress at application. Admission is space-available; check the Closed Programs page before applying. IDES transfer students must have taken ENGR 13100 and ENGR 13200 equivalents.","Calculus I","Calculus II","Calculus-based Chemistry","Calculus-based Physics","Advanced course in mathematics, chemistry, or physics","English composition or speech","Transforming Ideas to Innovations I (ENGR 13100 equivalent)","Transforming Ideas to Innovations II (ENGR 13200 equivalent)"],"recommendedCourses":["Speech","Humanities"],"source":"https://admissions.purdue.edu/become-student/transfer/engineering-transfer-criteria/"},
  "purdue-multidisciplinary-engineering-mde-c55c6b0a": {"requiredCourses":["Minimum 3.0 GPA. At least 24 credits of college coursework (excluding dual enrollment and AP/IB credit) must be completed before applying, and required courses cannot be in progress at application. Admission is space-available; check the Closed Programs page before applying. MDE transfer students must have taken ENGR 13100 and ENGR 13200 equivalents and submit a one-page statement of interest.","Calculus I","Calculus II","Calculus-based Chemistry","Calculus-based Physics","Advanced course in mathematics, chemistry, or physics","English composition or speech","Transforming Ideas to Innovations I (ENGR 13100 equivalent)","Transforming Ideas to Innovations II (ENGR 13200 equivalent)"],"recommendedCourses":["Speech","Humanities"],"source":"https://admissions.purdue.edu/become-student/transfer/engineering-transfer-criteria/"},
  "purdue-nuclear-engineering-94659264": {"requiredCourses":["Minimum 3.0 GPA. At least 24 credits of college coursework (excluding dual enrollment and AP/IB credit) must be completed before applying, and required courses cannot be in progress at application. Admission is space-available; check the Closed Programs page before applying.","Calculus I","Calculus II","Calculus-based Chemistry","Calculus-based Physics","Advanced course in mathematics, chemistry, or physics","English composition or speech"],"recommendedCourses":["Speech","Humanities","Transforming Ideas to Innovations I (ENGR 13100 equivalent)","Transforming Ideas to Innovations II (ENGR 13200 equivalent)"],"source":"https://admissions.purdue.edu/become-student/transfer/engineering-transfer-criteria/"},
  "purdue-39671bc6-accounting-genuine": {"requiredCourses":["Minimum 3.0 GPA and a grade of B or better in any college-level calculus class. Daniels School of Business majors are admitted as pre-majors; check the Closed Programs page before applying.","College-level calculus (grade of B or better)"],"recommendedCourses":["Microeconomics","Introductory accounting","English composition","Speech"],"source":"https://admission.purdue.edu/majors/accounting/"},
  "purdue-39671bc6-finance-genuine": {"requiredCourses":["Minimum 3.0 GPA and a grade of B or better in any college-level calculus class. Daniels School of Business majors are admitted as pre-majors; check the Closed Programs page before applying.","College-level calculus (grade of B or better)"],"recommendedCourses":["Microeconomics","Introductory accounting","English composition","Speech"],"source":"https://admissions.purdue.edu/majors/finance"},
  "purdue-39671bc6-marketing-genuine": {"requiredCourses":["Minimum 3.0 GPA and a grade of B or better in any college-level calculus class. Daniels School of Business majors are admitted as pre-majors; check the Closed Programs page before applying.","College-level calculus (grade of B or better)"],"recommendedCourses":["Microeconomics","Introductory accounting","English composition","Speech"],"source":"https://admissions.purdue.edu/majors/marketing/"},
  "purdue-39671bc6-management-genuine": {"requiredCourses":["Purdue's major is General Management (pre-major). Minimum 3.0 GPA and a grade of B or better in any college-level calculus class. Check the Closed Programs page before applying.","College-level calculus (grade of B or better)"],"recommendedCourses":["Microeconomics","Introductory accounting","English composition","Speech"],"source":"https://admissions.purdue.edu/majors/general-management"},
  "purdue-39671bc6-economics-genuine": {"requiredCourses":["Economics (Business), admitted as a pre-major. Minimum 3.0 GPA and a grade of B or better in any college-level calculus class. Check the Closed Programs page before applying.","College-level calculus (grade of B or better)"],"recommendedCourses":["Microeconomics","Macroeconomics","English composition","Speech"],"source":"https://admissions.purdue.edu/majors/economics-school-of-business/"},
  "purdue-39671bc6-psychology-genuine": {"requiredCourses":["Minimum 2.5 GPA. Purdue publishes no major-specific required prerequisite courses for transfer admission to this major beyond the GPA minimum; recommended courses are preparation only. Check the Closed Programs page before applying. Purdue's major name is Psychological Sciences."],"recommendedCourses":["Introduction to Psychology","Statistics","English composition"],"source":"https://admissions.purdue.edu/majors/psychological-sciences/"},
  "purdue-39671bc6-political-science-genuine": {"requiredCourses":["Minimum 2.5 GPA. Purdue publishes no major-specific required prerequisite courses for transfer admission to this major beyond the GPA minimum; recommended courses are preparation only. Check the Closed Programs page before applying."],"recommendedCourses":["Introduction to American Government","Introduction to International Relations","Statistics"],"source":"https://admissions.purdue.edu/majors/political-science"},
  "purdue-39671bc6-sociology-genuine": {"requiredCourses":["Minimum 2.5 GPA. Purdue publishes no major-specific required prerequisite courses for transfer admission to this major beyond the GPA minimum; recommended courses are preparation only. Check the Closed Programs page before applying."],"recommendedCourses":["Introduction to Sociology","Statistics"],"source":"https://admission.purdue.edu/majors/sociology/"},
  "purdue-39671bc6-history-genuine": {"requiredCourses":["Minimum 2.5 GPA. Purdue publishes no major-specific required prerequisite courses for transfer admission to this major beyond the GPA minimum; recommended courses are preparation only. Check the Closed Programs page before applying."],"recommendedCourses":["U.S. History","World History","English composition"],"source":"https://admissions.purdue.edu/majors/history"},
  "purdue-39671bc6-communications-genuine": {"requiredCourses":["Minimum 2.5 GPA. Purdue publishes no major-specific required prerequisite courses for transfer admission to this major beyond the GPA minimum; recommended courses are preparation only. Check the Closed Programs page before applying. Purdue's major name is Communication (singular)."],"recommendedCourses":["Public Speaking","Introduction to Communication"],"source":"https://admissions.purdue.edu/majors/communication"},
  "purdue-39671bc6-philosophy-genuine": {"requiredCourses":["Minimum 2.5 GPA. Purdue publishes no major-specific required prerequisite courses for transfer admission to this major beyond the GPA minimum; recommended courses are preparation only. Check the Closed Programs page before applying."],"recommendedCourses":["Introduction to Philosophy","Logic","English composition"],"source":"https://admissions.purdue.edu/majors/philosophy"},
  "purdue-39671bc6-mathematics-genuine": {"requiredCourses":["Minimum 2.5 GPA and at least one semester of college-level calculus equivalent to MA 16100 or MA 16500 with a grade of C or higher. Check the Closed Programs page before applying.","Calculus I (grade of C or higher)"],"recommendedCourses":["Calculus II","Linear Algebra"],"source":"https://admissions.purdue.edu/majors/mathematics"},
  "purdue-39671bc6-statistics-genuine": {"requiredCourses":["Minimum 2.5 GPA and at least one semester of college-level calculus equivalent to MA 16100 or MA 16500 with a grade of C or higher. Check the Closed Programs page before applying. Verified against the Statistics, Math Emphasis major page.","Calculus I (grade of C or higher)"],"recommendedCourses":["Calculus II","Introduction to Statistics"],"source":"https://admissions.purdue.edu/majors/statistics-with-mathematics-option/"},
  "purdue-39671bc6-biochemistry-genuine": {"requiredCourses":["Minimum 2.5 GPA and at least one semester of college-level calculus equivalent to MA 16100 or MA 16500 with a grade of C or higher. Check the Closed Programs page before applying. Verified against the Biochemistry (Chemistry) major page.","Calculus I (grade of C or higher)"],"recommendedCourses":["General Chemistry I","General Chemistry II","General Biology"],"source":"https://admissions.purdue.edu/majors/biochemistry-chemistry/"},
  "purdue-39671bc6-public-health-genuine": {"requiredCourses":["Minimum 2.5 GPA and completion of a college-level biology or chemistry course with a grade of C or higher. Check the Closed Programs page before applying.","College-level biology or chemistry (grade of C or higher)"],"recommendedCourses":["Statistics","Introduction to Public Health"],"source":"https://admissions.purdue.edu/majors/public-health/"},
  "purdue-39671bc6-computer-science-genuine": {"requiredCourses":["Closed to transfer students: Purdue's Department of Computer Science states it is a closed program and does not accept transfer students from other universities at West Lafayette or Indianapolis. Current Purdue students may request a change of major (CODO) on a space-available basis only."],"recommendedCourses":[],"source":"https://www.cs.purdue.edu/future-students/faq.html"},
  "purdue-39671bc6-data-science-genuine": {"requiredCourses":["Closed to external transfer students as part of Purdue's closed Department of Computer Science programs (Computer Science, Data Science, and Artificial Intelligence); the department does not accept transfer students from other universities. Current Purdue students may request CODO on a space-available basis only. Verify current status on Purdue's Closed Programs page before applying."],"recommendedCourses":[],"source":"https://www.cs.purdue.edu/future-students/faq.html"},
  "purdue-39671bc6-nursing-genuine": {"requiredCourses":["Nursing is currently closed to transfer students at Purdue West Lafayette. Check the Closed Programs page for any future reopening before applying."],"recommendedCourses":[],"source":"https://admission.purdue.edu/majors/nursing/"},
  // Cornell majors verified 2026-12-30 (admissions.cornell.edu, Duffield
  // Engineering transfer requirements, CALS/Dyson pages): college-level
  // selection; Engineering required = 4 basic gate courses only, the
  // sophomore-standing approximation is recommended; CAS majors whose
  // prerequisites are unpublished (not "none") carry verified:false.
  "cornell-university-30aa90f4-computer-science-genuine": {"requiredCourses":["Transfer condition — Cornell admits by college; this entry is verified for the Duffield College of Engineering route into Computer Science (B.S.). The four basic Common Curriculum courses (MATH 1910 and 1920 equivalents, PHYS 1112 with lab, CHEM 2090 with lab) must be completed or in progress at application or the application is not reviewed; the remaining courses are listed here as recommended because they are Cornell's published approximation for sophomore standing, and missing major coursework is handled case by case, with additional courses expected for junior standing. Cornell Engineering publishes no minimum GPA for transfer applicants; transfer credit is capped at 33 credits per full-time year and 66 total, at least 60 credits must be completed at Cornell, and transferred courses need a grade of C or better (not C-). Computer Science is also offered as a B.A. through Arts and Sciences and Bowers, whose transfer conditions differ from this Engineering route. Verified 2026-12-30","Integral Calculus with Series (MATH 1910 equivalent)","Multivariable Calculus for Engineers (MATH 1920 equivalent)","Calculus-based Physics I: Mechanics and Heat with lab (PHYS 1112/1110 equivalent)","Engineering General Chemistry with lab (CHEM 2090/2091 equivalent)"],"recommendedCourses":["Introduction to Engineering (ENGRI equivalent)","Introduction to Computing (CS 1110/1112 equivalent)","First-Year Writing Seminar I","First-Year Writing Seminar II"],"source":"https://www.duffield.cornell.edu/admissions/transfer-applicants/requirements"},
  "cornell-university-mechanical-engineering-09ba9556": {"requiredCourses":["Transfer condition — Cornell admits by college; this entry is verified for the Duffield College of Engineering route into Mechanical Engineering. The four basic Common Curriculum courses (MATH 1910 and 1920 equivalents, PHYS 1112 with lab, CHEM 2090 with lab) must be completed or in progress at application or the application is not reviewed; the remaining courses are listed here as recommended because they are Cornell's published approximation for sophomore standing, and missing major coursework is handled case by case, with additional courses expected for junior standing. Cornell Engineering publishes no minimum GPA for transfer applicants; transfer credit is capped at 33 credits per full-time year and 66 total, at least 60 credits must be completed at Cornell, and transferred courses need a grade of C or better (not C-). Verified 2026-12-30","Integral Calculus with Series (MATH 1910 equivalent)","Multivariable Calculus for Engineers (MATH 1920 equivalent)","Calculus-based Physics I: Mechanics and Heat with lab (PHYS 1112/1110 equivalent)","Engineering General Chemistry with lab (CHEM 2090/2091 equivalent)"],"recommendedCourses":["Introduction to Computing (CS 1110/1112 equivalent)","Introduction to Engineering (ENGRI equivalent)","First-Year Writing Seminar I","First-Year Writing Seminar II"],"source":"https://www.duffield.cornell.edu/admissions/transfer-applicants/requirements"},
  "cornell-university-civil-engineering-ac557962": {"requiredCourses":["Transfer condition — Cornell admits by college; this entry is verified for the Duffield College of Engineering route into Civil Engineering. The four basic Common Curriculum courses (MATH 1910 and 1920 equivalents, PHYS 1112 with lab, CHEM 2090 with lab) must be completed or in progress at application or the application is not reviewed; the remaining courses are listed here as recommended because they are Cornell's published approximation for sophomore standing, and missing major coursework is handled case by case, with additional courses expected for junior standing. Cornell Engineering publishes no minimum GPA for transfer applicants; transfer credit is capped at 33 credits per full-time year and 66 total, at least 60 credits must be completed at Cornell, and transferred courses need a grade of C or better (not C-). Verified 2026-12-30","Integral Calculus with Series (MATH 1910 equivalent)","Multivariable Calculus for Engineers (MATH 1920 equivalent)","Calculus-based Physics I: Mechanics and Heat with lab (PHYS 1112/1110 equivalent)","Engineering General Chemistry with lab (CHEM 2090/2091 equivalent)"],"recommendedCourses":["Introduction to Engineering (ENGRI equivalent)","Introduction to Computing (CS 1110/1112 equivalent)","First-Year Writing Seminar I","First-Year Writing Seminar II"],"source":"https://www.duffield.cornell.edu/admissions/transfer-applicants/requirements"},
  "cornell-university-chemical-engineering-6196dc8b": {"requiredCourses":["Transfer condition — Cornell admits by college; this entry is verified for the Duffield College of Engineering route into Chemical Engineering. The four basic Common Curriculum courses (MATH 1910 and 1920 equivalents, PHYS 1112 with lab, CHEM 2090 with lab) must be completed or in progress at application or the application is not reviewed; the remaining courses are listed here as recommended because they are Cornell's published approximation for sophomore standing, and missing major coursework is handled case by case, with additional courses expected for junior standing. Cornell Engineering publishes no minimum GPA for transfer applicants; transfer credit is capped at 33 credits per full-time year and 66 total, at least 60 credits must be completed at Cornell, and transferred courses need a grade of C or better (not C-). Cornell encourages Chemical Engineering transfers to apply to enter as sophomores because some required sophomore courses are not available at most two-year colleges. Verified 2026-12-30","Integral Calculus with Series (MATH 1910 equivalent)","Multivariable Calculus for Engineers (MATH 1920 equivalent)","Calculus-based Physics I: Mechanics and Heat with lab (PHYS 1112/1110 equivalent)","Engineering General Chemistry with lab (CHEM 2090/2091 equivalent)"],"recommendedCourses":["General Chemistry II with lab (CHEM 2080/2081 equivalent)","Introduction to Computing (CS 1110/1112 equivalent)","Introduction to Engineering (ENGRI equivalent)","First-Year Writing Seminar I","First-Year Writing Seminar II"],"source":"https://www.duffield.cornell.edu/admissions/transfer-applicants/requirements"},
  "cornell-university-biomedical-engineering-43aa9eec": {"requiredCourses":["Transfer condition — Cornell admits by college; this entry is verified for the Duffield College of Engineering route into Biomedical Engineering. The four basic Common Curriculum courses (MATH 1910 and 1920 equivalents, PHYS 1112 with lab, CHEM 2090 with lab) must be completed or in progress at application or the application is not reviewed; the remaining courses are listed here as recommended because they are Cornell's published approximation for sophomore standing, and missing major coursework is handled case by case, with additional courses expected for junior standing. Cornell Engineering publishes no minimum GPA for transfer applicants; transfer credit is capped at 33 credits per full-time year and 66 total, at least 60 credits must be completed at Cornell, and transferred courses need a grade of C or better (not C-). Verified 2026-12-30","Integral Calculus with Series (MATH 1910 equivalent)","Multivariable Calculus for Engineers (MATH 1920 equivalent)","Calculus-based Physics I: Mechanics and Heat with lab (PHYS 1112/1110 equivalent)","Engineering General Chemistry with lab (CHEM 2090/2091 equivalent)"],"recommendedCourses":["Introduction to Engineering (ENGRI equivalent)","Introductory Biology: Cell and Developmental Biology","Introduction to Computing (CS 1110/1112 equivalent)","First-Year Writing Seminar I","First-Year Writing Seminar II"],"source":"https://www.duffield.cornell.edu/admissions/transfer-applicants/requirements"},
  "cornell-university-biological-engineering-1d397033": {"requiredCourses":["Transfer condition — Cornell admits by college; this entry is verified for the Duffield College of Engineering route into Biological Engineering. The four basic Common Curriculum courses (MATH 1910 and 1920 equivalents, PHYS 1112 with lab, CHEM 2090 with lab) must be completed or in progress at application or the application is not reviewed; the remaining courses are listed here as recommended because they are Cornell's published approximation for sophomore standing, and missing major coursework is handled case by case, with additional courses expected for junior standing. Cornell Engineering publishes no minimum GPA for transfer applicants; transfer credit is capped at 33 credits per full-time year and 66 total, at least 60 credits must be completed at Cornell, and transferred courses need a grade of C or better (not C-). Biological Engineering is jointly administered with CALS, and the CALS application route publishes a different required-course list, so applicants must follow the list for the college they apply to. Verified 2026-12-30","Integral Calculus with Series (MATH 1910 equivalent)","Multivariable Calculus for Engineers (MATH 1920 equivalent)","Calculus-based Physics I: Mechanics and Heat with lab (PHYS 1112/1110 equivalent)","Engineering General Chemistry with lab (CHEM 2090/2091 equivalent)"],"recommendedCourses":["Introduction to Computing (CS 1110/1112 equivalent)","Investigative Biology Laboratory","Introductory Biology (comparative physiology, cell and developmental biology, or ecology and environment)","First-Year Writing Seminar I","First-Year Writing Seminar II"],"source":"https://www.duffield.cornell.edu/admissions/transfer-applicants/requirements"},
  "cornell-university-earth-and-atmospheric-sciences-e6ae3f8c": {"requiredCourses":["Transfer condition — Cornell admits by college; this entry is verified for the Duffield College of Engineering route into Earth and Climate Sciences (listed by Cornell Admissions as Earth and Climate Sciences; the CALS page still uses Earth and Atmospheric Sciences). The four basic Common Curriculum courses (MATH 1910 and 1920 equivalents, PHYS 1112 with lab, CHEM 2090 with lab) must be completed or in progress at application or the application is not reviewed; the remaining courses are listed here as recommended because they are Cornell's published approximation for sophomore standing, and missing major coursework is handled case by case, with additional courses expected for junior standing. Cornell Engineering publishes no minimum GPA for transfer applicants; transfer credit is capped at 33 credits per full-time year and 66 total, at least 60 credits must be completed at Cornell, and transferred courses need a grade of C or better (not C-). The major is also available through CALS and Arts and Sciences, and the CALS route publishes its own required-course list. Verified 2026-12-30","Integral Calculus with Series (MATH 1910 equivalent)","Multivariable Calculus for Engineers (MATH 1920 equivalent)","Calculus-based Physics I: Mechanics and Heat with lab (PHYS 1112/1110 equivalent)","Engineering General Chemistry with lab (CHEM 2090/2091 equivalent)"],"recommendedCourses":["Introductory College Biology","Introduction to Engineering (ENGRI equivalent)","First-Year Writing Seminar I","First-Year Writing Seminar II"],"source":"https://www.duffield.cornell.edu/admissions/transfer-applicants/requirements"},
  "cornell-university-electrical-computer-engineering-0bf88e92": {"requiredCourses":["Transfer condition — Cornell admits by college; this entry is verified for the Duffield College of Engineering route into Electrical and Computer Engineering. The four basic Common Curriculum courses (MATH 1910 and 1920 equivalents, PHYS 1112 with lab, CHEM 2090 with lab) must be completed or in progress at application or the application is not reviewed; the remaining courses are listed here as recommended because they are Cornell's published approximation for sophomore standing, and missing major coursework is handled case by case, with additional courses expected for junior standing. Cornell Engineering publishes no minimum GPA for transfer applicants; transfer credit is capped at 33 credits per full-time year and 66 total, at least 60 credits must be completed at Cornell, and transferred courses need a grade of C or better (not C-). Cornell notes successful transfer applicants to this major will generally have completed introductory coursework in digital logic design, circuits, or signal processing before applying. Verified 2026-12-30","Integral Calculus with Series (MATH 1910 equivalent)","Multivariable Calculus for Engineers (MATH 1920 equivalent)","Calculus-based Physics I: Mechanics and Heat with lab (PHYS 1112/1110 equivalent)","Engineering General Chemistry with lab (CHEM 2090/2091 equivalent)"],"recommendedCourses":["Introductory Circuits or Digital Logic and Computer Organization","Introduction to Computing (CS 1110/1112 equivalent)","First-Year Writing Seminar I","First-Year Writing Seminar II","Introductory Signal Processing"],"source":"https://www.duffield.cornell.edu/admissions/transfer-applicants/requirements"},
  "cornell-university-engineering-physics-2717d2bf": {"requiredCourses":["Transfer condition — Cornell admits by college; this entry is verified for the Duffield College of Engineering route into Engineering Physics. The four basic Common Curriculum courses (MATH 1910 and 1920 equivalents, PHYS 1112 with lab, CHEM 2090 with lab) must be completed or in progress at application or the application is not reviewed; the remaining courses are listed here as recommended because they are Cornell's published approximation for sophomore standing, and missing major coursework is handled case by case, with additional courses expected for junior standing. Cornell Engineering publishes no minimum GPA for transfer applicants; transfer credit is capped at 33 credits per full-time year and 66 total, at least 60 credits must be completed at Cornell, and transferred courses need a grade of C or better (not C-). Physics I: Mechanics and Special Relativity (PHYS 1116 equivalent) with lab may substitute for PHYS 1112/1110. Verified 2026-12-30","Integral Calculus with Series (MATH 1910 equivalent)","Multivariable Calculus for Engineers (MATH 1920 equivalent)","Calculus-based Physics I: Mechanics and Heat with lab (PHYS 1112/1110 equivalent)","Engineering General Chemistry with lab (CHEM 2090/2091 equivalent)"],"recommendedCourses":["Introduction to Computing (CS 1110/1112 equivalent)","Introduction to Engineering (ENGRI equivalent)","First-Year Writing Seminar I","First-Year Writing Seminar II"],"source":"https://www.duffield.cornell.edu/admissions/transfer-applicants/requirements"},
  "cornell-university-environmental-engineering-b73f45eb": {"requiredCourses":["Transfer condition — Cornell admits by college; this entry is verified for the Duffield College of Engineering route into Environmental Engineering. The four basic Common Curriculum courses (MATH 1910 and 1920 equivalents, PHYS 1112 with lab, CHEM 2090 with lab) must be completed or in progress at application or the application is not reviewed; the remaining courses are listed here as recommended because they are Cornell's published approximation for sophomore standing, and missing major coursework is handled case by case, with additional courses expected for junior standing. Cornell Engineering publishes no minimum GPA for transfer applicants; transfer credit is capped at 33 credits per full-time year and 66 total, at least 60 credits must be completed at Cornell, and transferred courses need a grade of C or better (not C-). Verified 2026-12-30","Integral Calculus with Series (MATH 1910 equivalent)","Multivariable Calculus for Engineers (MATH 1920 equivalent)","Calculus-based Physics I: Mechanics and Heat with lab (PHYS 1112/1110 equivalent)","Engineering General Chemistry with lab (CHEM 2090/2091 equivalent)"],"recommendedCourses":["Introduction to Computing (CS 1110/1112 equivalent)","First-Year Writing Seminar I","First-Year Writing Seminar II"],"source":"https://www.duffield.cornell.edu/admissions/transfer-applicants/requirements"},
  "cornell-university-materials-science-engineering-746b6079": {"requiredCourses":["Transfer condition — Cornell admits by college; this entry is verified for the Duffield College of Engineering route into Materials Science and Engineering. The four basic Common Curriculum courses (MATH 1910 and 1920 equivalents, PHYS 1112 with lab, CHEM 2090 with lab) must be completed or in progress at application or the application is not reviewed; the remaining courses are listed here as recommended because they are Cornell's published approximation for sophomore standing, and missing major coursework is handled case by case, with additional courses expected for junior standing. Cornell Engineering publishes no minimum GPA for transfer applicants; transfer credit is capped at 33 credits per full-time year and 66 total, at least 60 credits must be completed at Cornell, and transferred courses need a grade of C or better (not C-). Cornell encourages applicants unable to complete materials science courses at their current institution to demonstrate interest through related coursework or independent exploration. Verified 2026-12-30","Integral Calculus with Series (MATH 1910 equivalent)","Multivariable Calculus for Engineers (MATH 1920 equivalent)","Calculus-based Physics I: Mechanics and Heat with lab (PHYS 1112/1110 equivalent)","Engineering General Chemistry with lab (CHEM 2090/2091 equivalent)"],"recommendedCourses":["Introduction to Computing (CS 1110/1112 equivalent)","Introduction to Engineering (preferably with materials science content)","First-Year Writing Seminar I","First-Year Writing Seminar II"],"source":"https://www.duffield.cornell.edu/admissions/transfer-applicants/requirements"},
  "cornell-university-operations-research-engineering-70892a2d": {"requiredCourses":["Transfer condition — Cornell admits by college; this entry is verified for the Duffield College of Engineering route into Operations Research and Engineering. The four basic Common Curriculum courses (MATH 1910 and 1920 equivalents, PHYS 1112 with lab, CHEM 2090 with lab) must be completed or in progress at application or the application is not reviewed; the remaining courses are listed here as recommended because they are Cornell's published approximation for sophomore standing, and missing major coursework is handled case by case, with additional courses expected for junior standing. Cornell Engineering publishes no minimum GPA for transfer applicants; transfer credit is capped at 33 credits per full-time year and 66 total, at least 60 credits must be completed at Cornell, and transferred courses need a grade of C or better (not C-). Verified 2026-12-30","Integral Calculus with Series (MATH 1910 equivalent)","Multivariable Calculus for Engineers (MATH 1920 equivalent)","Calculus-based Physics I: Mechanics and Heat with lab (PHYS 1112/1110 equivalent)","Engineering General Chemistry with lab (CHEM 2090/2091 equivalent)"],"recommendedCourses":["Introduction to Computing (CS 1110/1112 equivalent)","Introduction to Engineering (ENGRI equivalent)","Linear Algebra for Engineers (MATH 2940 equivalent)","Basic Engineering Probability and Statistics (ENGRD 2700 equivalent)","First-Year Writing Seminar I","First-Year Writing Seminar II"],"source":"https://www.duffield.cornell.edu/admissions/transfer-applicants/requirements"},
  "cornell-university-30aa90f4-biology-genuine": {"requiredCourses":["Transfer condition — Cornell admits by college; this entry is verified for the CALS route into Biological Sciences (Cornell's official major name; the major is also offered through Arts and Sciences), where CALS transfer applicants apply directly to one major. The listed courses are CALS's required coursework for Fall 2027 sophomore-entry transfers, to be completed or in progress with a B or better before applying, and AP, IB, or GCE biology credit is not accepted for the biology year; junior-entry transfers must additionally complete Organic Chemistry I and II and Physics I and II with labs. Minimum GPA is 3.5 for Biological Sciences (CALS overall minimum is 3.0), applicants need at least two full-time semesters and no more than four semesters at a four-year institution, and fall admission only. Verified 2026-12-30","Introductory Biology I with lab","Introductory Biology II with lab","General Chemistry I with lab","General Chemistry II with lab","Calculus I","Calculus II or Statistics","College Writing / English Composition I","College Writing / English Composition II (or Public Speaking)"],"recommendedCourses":["Organic Chemistry I","Organic Chemistry II","Physics I with lab","Physics II with lab"],"source":"https://cals.cornell.edu/education/degrees-programs/biological-sciences-major"},
  "cornell-university-30aa90f4-communications-genuine": {"requiredCourses":["Transfer condition — Cornell admits by college; this entry is verified for the CALS route into Communication (Cornell's official major name, singular), where CALS transfer applicants apply directly to one major. The listed courses are CALS's required coursework for Fall 2027 sophomore-entry transfers (labs recommended for biology and for chemistry or physics); junior-entry transfers must take both Psychology and Sociology and add a course aligning with CALS Cultural, Social, and Historical Understanding. Strong candidates maintain a minimum 3.0 GPA with B or higher in required coursework, applicants need at least two full-time semesters and no more than four semesters at a four-year institution, and fall admission only. Verified 2026-12-30","College Writing / English Composition I","College Writing / English Composition II (or Public Speaking)","Statistics","Introductory Psychology or Introductory Sociology","Introductory Biology I","Introductory Biology II","General Chemistry I or Physics I"],"recommendedCourses":["Cultural, Social, and Historical Understanding course (junior entry)"],"source":"https://cals.cornell.edu/education/degrees-programs/communication-major-minor"},
  "cornell-university-30aa90f4-economics-genuine": {"requiredCourses":["Transfer condition — Cornell admits by college; this entry is verified for the College of Arts and Sciences route, and Cornell does not admit Arts and Sciences transfers with fewer than two years elsewhere directly into a major, so Economics is declared after arrival. Cornell publishes no major-specific required prerequisite courses and no minimum GPA for regular Arts and Sciences transfer admission, so no required courses are listed; junior entrants, however, must have fulfilled the prerequisite coursework for their intended major as listed by the department, especially in sequential subjects. At most 60 credits may transfer and at least 60 credits plus four semesters in residence must be completed in Arts and Sciences at Cornell. Verified 2026-12-30"],"recommendedCourses":[],"source":"https://as.cornell.edu/advising/internal-transfer","verified":false},
  "cornell-university-30aa90f4-psychology-genuine": {"requiredCourses":["Transfer condition — Cornell admits by college; this entry is verified for the College of Arts and Sciences route, and Cornell does not admit Arts and Sciences transfers with fewer than two years elsewhere directly into a major, so Psychology is declared after arrival. Cornell publishes no major-specific required prerequisite courses and no minimum GPA for regular Arts and Sciences transfer admission, so no required courses are listed; junior entrants, however, must have fulfilled the prerequisite coursework for their intended major as listed by the department, especially in sequential subjects. At most 60 credits may transfer and at least 60 credits plus four semesters in residence must be completed in Arts and Sciences at Cornell. Verified 2026-12-30"],"recommendedCourses":[],"source":"https://as.cornell.edu/advising/internal-transfer","verified":false},
  "cornell-university-30aa90f4-political-science-genuine": {"requiredCourses":["Transfer condition — Cornell admits by college; this entry is verified for the College of Arts and Sciences route, and Cornell does not admit Arts and Sciences transfers with fewer than two years elsewhere directly into a major, so Government (Cornell's official major name for political science) is declared after arrival. Cornell publishes no major-specific required prerequisite courses and no minimum GPA for regular Arts and Sciences transfer admission, so no required courses are listed; junior entrants, however, must have fulfilled the prerequisite coursework for their intended major as listed by the department, especially in sequential subjects. At most 60 credits may transfer and at least 60 credits plus four semesters in residence must be completed in Arts and Sciences at Cornell. Verified 2026-12-30"],"recommendedCourses":[],"source":"https://as.cornell.edu/advising/internal-transfer","verified":false},
  "cornell-university-30aa90f4-sociology-genuine": {"requiredCourses":["Transfer condition — Cornell admits by college; this entry is verified for the College of Arts and Sciences route, and Cornell does not admit Arts and Sciences transfers with fewer than two years elsewhere directly into a major, so Sociology is declared after arrival. Cornell publishes no major-specific required prerequisite courses and no minimum GPA for regular Arts and Sciences transfer admission, so no required courses are listed; junior entrants, however, must have fulfilled the prerequisite coursework for their intended major as listed by the department, especially in sequential subjects. At most 60 credits may transfer and at least 60 credits plus four semesters in residence must be completed in Arts and Sciences at Cornell. Verified 2026-12-30"],"recommendedCourses":[],"source":"https://as.cornell.edu/advising/internal-transfer","verified":false},
  "cornell-university-30aa90f4-history-genuine": {"requiredCourses":["Transfer condition — Cornell admits by college; this entry is verified for the College of Arts and Sciences route, and Cornell does not admit Arts and Sciences transfers with fewer than two years elsewhere directly into a major, so History is declared after arrival. Cornell publishes no major-specific required prerequisite courses and no minimum GPA for regular Arts and Sciences transfer admission, so no required courses are listed; junior entrants, however, must have fulfilled the prerequisite coursework for their intended major as listed by the department, especially in sequential subjects. At most 60 credits may transfer and at least 60 credits plus four semesters in residence must be completed in Arts and Sciences at Cornell. Verified 2026-12-30"],"recommendedCourses":[],"source":"https://as.cornell.edu/advising/internal-transfer","verified":false},
  "cornell-university-30aa90f4-english-genuine": {"requiredCourses":["Transfer condition — Cornell admits by college; this entry is verified for the College of Arts and Sciences route, and Cornell does not admit Arts and Sciences transfers with fewer than two years elsewhere directly into a major, so English is declared after arrival. Cornell publishes no major-specific required prerequisite courses and no minimum GPA for regular Arts and Sciences transfer admission, so no required courses are listed; junior entrants, however, must have fulfilled the prerequisite coursework for their intended major as listed by the department, especially in sequential subjects. At most 60 credits may transfer and at least 60 credits plus four semesters in residence must be completed in Arts and Sciences at Cornell. Verified 2026-12-30"],"recommendedCourses":[],"source":"https://as.cornell.edu/advising/internal-transfer","verified":false},
  "cornell-university-30aa90f4-chemistry-genuine": {"requiredCourses":["Transfer condition — Cornell admits by college; this entry is verified for the College of Arts and Sciences route, and Cornell does not admit Arts and Sciences transfers with fewer than two years elsewhere directly into a major, so Chemistry is declared after arrival. Cornell publishes no major-specific required prerequisite courses and no minimum GPA for regular Arts and Sciences transfer admission, so no required courses are listed; junior entrants, however, must have fulfilled the prerequisite coursework for their intended major as listed by the department, especially in sequential subjects. At most 60 credits may transfer and at least 60 credits plus four semesters in residence must be completed in Arts and Sciences at Cornell. Chemistry is a sequential science, so junior entrants should expect department prerequisite sequences in chemistry, mathematics, and physics to matter even though Cornell publishes no transfer-admission course list. Verified 2026-12-30"],"recommendedCourses":[],"source":"https://as.cornell.edu/advising/internal-transfer","verified":false},
  "cornell-university-30aa90f4-physics-genuine": {"requiredCourses":["Transfer condition — Cornell admits by college; this entry is verified for the College of Arts and Sciences route, and Cornell does not admit Arts and Sciences transfers with fewer than two years elsewhere directly into a major, so Physics is declared after arrival. Cornell publishes no major-specific required prerequisite courses and no minimum GPA for regular Arts and Sciences transfer admission, so no required courses are listed; junior entrants, however, must have fulfilled the prerequisite coursework for their intended major as listed by the department, especially in sequential subjects. At most 60 credits may transfer and at least 60 credits plus four semesters in residence must be completed in Arts and Sciences at Cornell. Physics is a sequential science, so junior entrants should expect department prerequisite sequences in physics and mathematics to matter even though Cornell publishes no transfer-admission course list. Verified 2026-12-30"],"recommendedCourses":[],"source":"https://as.cornell.edu/advising/internal-transfer","verified":false},
  "cornell-university-30aa90f4-statistics-genuine": {"requiredCourses":["Transfer condition — Cornell admits by college; this entry is verified for the College of Arts and Sciences route, and Cornell does not admit Arts and Sciences transfers with fewer than two years elsewhere directly into a major, so Statistical Science (Cornell's official Arts and Sciences major name; Statistics and Biometry is the related CALS major) is declared after arrival. Cornell publishes no major-specific required prerequisite courses and no minimum GPA for regular Arts and Sciences transfer admission, so no required courses are listed; junior entrants, however, must have fulfilled the prerequisite coursework for their intended major as listed by the department, especially in sequential subjects. At most 60 credits may transfer and at least 60 credits plus four semesters in residence must be completed in Arts and Sciences at Cornell. Verified 2026-12-30"],"recommendedCourses":[],"source":"https://as.cornell.edu/advising/internal-transfer","verified":false},
  "cornell-university-30aa90f4-philosophy-genuine": {"requiredCourses":["Transfer condition — Cornell admits by college; this entry is verified for the College of Arts and Sciences route, and Cornell does not admit Arts and Sciences transfers with fewer than two years elsewhere directly into a major, so Philosophy is declared after arrival. Cornell publishes no major-specific required prerequisite courses and no minimum GPA for regular Arts and Sciences transfer admission, so no required courses are listed; junior entrants, however, must have fulfilled the prerequisite coursework for their intended major as listed by the department, especially in sequential subjects. At most 60 credits may transfer and at least 60 credits plus four semesters in residence must be completed in Arts and Sciences at Cornell. Verified 2026-12-30"],"recommendedCourses":[],"source":"https://as.cornell.edu/advising/internal-transfer","verified":false},
  "cornell-university-30aa90f4-mathematics-genuine": {"requiredCourses":["Transfer condition — Cornell admits by college; this entry is verified for the College of Arts and Sciences route into Mathematics, and Arts and Sciences transfers with fewer than two years elsewhere are not admitted directly into a major and may complete these prerequisites at Cornell by the end of sophomore year. The courses listed here as recommended are the Mathematics department's published prerequisites for junior-entry transfer: introductory linear algebra, multivariable calculus including Green's, Stokes', and Divergence Theorems, and introductory programming (AP credit may substitute for programming, and missing programming can be completed in the first Cornell semester on provisional admission). Cornell publishes no minimum GPA for regular Arts and Sciences transfer admission; at most 60 credits may transfer and at least 60 credits plus four semesters in residence must be completed in Arts and Sciences. Verified 2026-12-30"],"recommendedCourses":["Linear Algebra","Multivariable Calculus","Introduction to Computer Programming"],"source":"https://math.cornell.edu/applying-math-major-transfer-student"},
  // NYU majors verified 2026-12-30 (bulletins.nyu.edu Stern admissions,
  // Meyers Nursing transfer page): Stern concentrations require calculus
  // and writing at sophomore entry (junior-year courses recommended);
  // Nursing publishes no required prerequisites; CAS/Tandon/MCC majors
  // with unpublished prerequisites carry verified:false.
  "new-york-university-4665a194-computer-science-genuine": {"requiredCourses":["Transfer condition — NYU reviews external transfer applicants holistically by school and program, publishes no minimum GPA and no major-specific required prerequisite courses for CAS transfer admission. Fall deadline March 15, spring deadline October 15; one letter of recommendation is required and transfer credit is capped at 64 credits. This is the CAS BA, distinct from the Tandon BS in Computer Science. Verified 2026-12-30"],"recommendedCourses":[],"source":"https://bulletins.nyu.edu/undergraduate/arts-science/programs","verified":false},
  "new-york-university-4665a194-data-science-genuine": {"requiredCourses":["Transfer condition — NYU reviews external transfer applicants holistically by school and program, publishes no minimum GPA and no major-specific required prerequisite courses for CAS transfer admission. Fall deadline March 15, spring deadline October 15; one letter of recommendation is required and transfer credit is capped at 64 credits. Data Science majors must also complete a second major or a CAS minor. Verified 2026-12-30"],"recommendedCourses":[],"source":"https://bulletins.nyu.edu/undergraduate/arts-science/programs","verified":false},
  "new-york-university-4665a194-economics-genuine": {"requiredCourses":["Transfer condition — NYU reviews external transfer applicants holistically by school and program, publishes no minimum GPA and no major-specific required prerequisite courses for CAS transfer admission. Fall deadline March 15, spring deadline October 15; one letter of recommendation is required and transfer credit is capped at 64 credits. Stern also offers an Economics concentration within its BS in Business, which follows Stern's published transfer prerequisites instead. Verified 2026-12-30"],"recommendedCourses":[],"source":"https://bulletins.nyu.edu/undergraduate/arts-science/programs","verified":false},
  "new-york-university-4665a194-psychology-genuine": {"requiredCourses":["Transfer condition — NYU reviews external transfer applicants holistically by school and program, publishes no minimum GPA and no major-specific required prerequisite courses for CAS transfer admission. Fall deadline March 15, spring deadline October 15; one letter of recommendation is required and transfer credit is capped at 64 credits. Verified 2026-12-30"],"recommendedCourses":[],"source":"https://bulletins.nyu.edu/undergraduate/arts-science/programs","verified":false},
  "new-york-university-4665a194-political-science-genuine": {"requiredCourses":["Transfer condition — NYU reviews external transfer applicants holistically by school and program, publishes no minimum GPA and no major-specific required prerequisite courses for CAS transfer admission. Fall deadline March 15, spring deadline October 15; one letter of recommendation is required and transfer credit is capped at 64 credits. NYU's CAS major is named Politics, not Political Science. Verified 2026-12-30"],"recommendedCourses":[],"source":"https://bulletins.nyu.edu/undergraduate/arts-science/programs","verified":false},
  "new-york-university-4665a194-sociology-genuine": {"requiredCourses":["Transfer condition — NYU reviews external transfer applicants holistically by school and program, publishes no minimum GPA and no major-specific required prerequisite courses for CAS transfer admission. Fall deadline March 15, spring deadline October 15; one letter of recommendation is required and transfer credit is capped at 64 credits. Verified 2026-12-30"],"recommendedCourses":[],"source":"https://bulletins.nyu.edu/undergraduate/arts-science/programs","verified":false},
  "new-york-university-4665a194-history-genuine": {"requiredCourses":["Transfer condition — NYU reviews external transfer applicants holistically by school and program, publishes no minimum GPA and no major-specific required prerequisite courses for CAS transfer admission. Fall deadline March 15, spring deadline October 15; one letter of recommendation is required and transfer credit is capped at 64 credits. Verified 2026-12-30"],"recommendedCourses":[],"source":"https://bulletins.nyu.edu/undergraduate/arts-science/programs","verified":false},
  "new-york-university-4665a194-english-genuine": {"requiredCourses":["Transfer condition — NYU reviews external transfer applicants holistically by school and program, publishes no minimum GPA and no major-specific required prerequisite courses for CAS transfer admission. Fall deadline March 15, spring deadline October 15; one letter of recommendation is required and transfer credit is capped at 64 credits. Verified 2026-12-30"],"recommendedCourses":[],"source":"https://bulletins.nyu.edu/undergraduate/arts-science/programs","verified":false},
  "new-york-university-4665a194-biology-genuine": {"requiredCourses":["Transfer condition — NYU reviews external transfer applicants holistically by school and program, publishes no minimum GPA and no major-specific required prerequisite courses for CAS transfer admission. Fall deadline March 15, spring deadline October 15; one letter of recommendation is required and transfer credit is capped at 64 credits. Verified 2026-12-30"],"recommendedCourses":[],"source":"https://bulletins.nyu.edu/undergraduate/arts-science/programs","verified":false},
  "new-york-university-4665a194-biochemistry-genuine": {"requiredCourses":["Transfer condition — NYU reviews external transfer applicants holistically by school and program, publishes no minimum GPA and no major-specific required prerequisite courses for CAS transfer admission. Fall deadline March 15, spring deadline October 15; one letter of recommendation is required and transfer credit is capped at 64 credits. Verified 2026-12-30"],"recommendedCourses":[],"source":"https://bulletins.nyu.edu/undergraduate/arts-science/programs","verified":false},
  "new-york-university-4665a194-chemistry-genuine": {"requiredCourses":["Transfer condition — NYU reviews external transfer applicants holistically by school and program, publishes no minimum GPA and no major-specific required prerequisite courses for CAS transfer admission. Fall deadline March 15, spring deadline October 15; one letter of recommendation is required and transfer credit is capped at 64 credits. Verified 2026-12-30"],"recommendedCourses":[],"source":"https://bulletins.nyu.edu/undergraduate/arts-science/programs","verified":false},
  "new-york-university-4665a194-physics-genuine": {"requiredCourses":["Transfer condition — NYU reviews external transfer applicants holistically by school and program, publishes no minimum GPA and no major-specific required prerequisite courses for CAS transfer admission. Fall deadline March 15, spring deadline October 15; one letter of recommendation is required and transfer credit is capped at 64 credits. This is the CAS Physics major, distinct from Tandon's Applied Physics BS and Mathematics and Physics BS. Verified 2026-12-30"],"recommendedCourses":[],"source":"https://bulletins.nyu.edu/undergraduate/arts-science/programs","verified":false},
  "new-york-university-4665a194-mathematics-genuine": {"requiredCourses":["Transfer condition — NYU reviews external transfer applicants holistically by school and program, publishes no minimum GPA and no major-specific required prerequisite courses for CAS transfer admission. Fall deadline March 15, spring deadline October 15; one letter of recommendation is required and transfer credit is capped at 64 credits. This is the CAS BA, distinct from the Tandon BS in Mathematics. Verified 2026-12-30"],"recommendedCourses":[],"source":"https://bulletins.nyu.edu/undergraduate/arts-science/programs","verified":false},
  "new-york-university-4665a194-international-relations-genuine": {"requiredCourses":["Transfer condition — NYU reviews external transfer applicants holistically by school and program, publishes no minimum GPA and no major-specific required prerequisite courses for CAS transfer admission. Fall deadline March 15, spring deadline October 15; one letter of recommendation is required and transfer credit is capped at 64 credits. Verified 2026-12-30"],"recommendedCourses":[],"source":"https://bulletins.nyu.edu/undergraduate/arts-science/programs","verified":false},
  "new-york-university-4665a194-philosophy-genuine": {"requiredCourses":["Transfer condition — NYU reviews external transfer applicants holistically by school and program, publishes no minimum GPA and no major-specific required prerequisite courses for CAS transfer admission. Fall deadline March 15, spring deadline October 15; one letter of recommendation is required and transfer credit is capped at 64 credits. Verified 2026-12-30"],"recommendedCourses":[],"source":"https://bulletins.nyu.edu/undergraduate/arts-science/programs","verified":false},
  "new-york-university-4665a194-finance-genuine": {"requiredCourses":["Transfer condition — Finance is a concentration within Stern's BS in Business (declared by the end of junior year), not a standalone major, and external transfer admission is to Stern for fall entry only, limited by space, with no published minimum GPA and no incoming seniors. Sophomore-year transfers should have completed at least one semester of calculus or higher and one semester of writing/composition (two preferred); junior-year transfers should also have completed statistics with regression, financial accounting, and microeconomics, the three junior-year courses are listed here as recommended because they apply only to junior entry. At least 64 units must be completed in residence at Stern. Verified 2026-12-30","Calculus","Writing/Composition"],"recommendedCourses":["Statistics with Regression","Financial Accounting","Microeconomics"],"source":"https://bulletins.nyu.edu/undergraduate/business/admissions"},
  "new-york-university-4665a194-accounting-genuine": {"requiredCourses":["Transfer condition — Accounting is a concentration within Stern's BS in Business (declared by the end of junior year), not a standalone major, and external transfer admission is to Stern for fall entry only, limited by space, with no published minimum GPA and no incoming seniors. Sophomore-year transfers should have completed at least one semester of calculus or higher and one semester of writing/composition (two preferred); junior-year transfers should also have completed statistics with regression, financial accounting, and microeconomics, the three junior-year courses are listed here as recommended because they apply only to junior entry. At least 64 units must be completed in residence at Stern. Verified 2026-12-30","Calculus","Writing/Composition"],"recommendedCourses":["Statistics with Regression","Financial Accounting","Microeconomics"],"source":"https://bulletins.nyu.edu/undergraduate/business/admissions"},
  "new-york-university-4665a194-marketing-genuine": {"requiredCourses":["Transfer condition — Marketing is a concentration within Stern's BS in Business (declared by the end of junior year), not a standalone major, and external transfer admission is to Stern for fall entry only, limited by space, with no published minimum GPA and no incoming seniors. Sophomore-year transfers should have completed at least one semester of calculus or higher and one semester of writing/composition (two preferred); junior-year transfers should also have completed statistics with regression, financial accounting, and microeconomics, the three junior-year courses are listed here as recommended because they apply only to junior entry. At least 64 units must be completed in residence at Stern. Verified 2026-12-30","Calculus","Writing/Composition"],"recommendedCourses":["Statistics with Regression","Financial Accounting","Microeconomics"],"source":"https://bulletins.nyu.edu/undergraduate/business/admissions"},
  "new-york-university-4665a194-management-genuine": {"requiredCourses":["Transfer condition — Management and Organizations is a concentration within Stern's BS in Business (declared by the end of junior year), not a standalone major, and external transfer admission is to Stern for fall entry only, limited by space, with no published minimum GPA and no incoming seniors. Sophomore-year transfers should have completed at least one semester of calculus or higher and one semester of writing/composition (two preferred); junior-year transfers should also have completed statistics with regression, financial accounting, and microeconomics, the three junior-year courses are listed here as recommended because they apply only to junior entry. At least 64 units must be completed in residence at Stern. Verified 2026-12-30","Calculus","Writing/Composition"],"recommendedCourses":["Statistics with Regression","Financial Accounting","Microeconomics"],"source":"https://bulletins.nyu.edu/undergraduate/business/admissions"},
  "new-york-university-4665a194-statistics-genuine": {"requiredCourses":["Transfer condition — Statistics is a concentration within Stern's BS in Business (declared by the end of junior year), not a standalone major, and external transfer admission is to Stern for fall entry only, limited by space, with no published minimum GPA and no incoming seniors. Sophomore-year transfers should have completed at least one semester of calculus or higher and one semester of writing/composition (two preferred); junior-year transfers should also have completed statistics with regression, financial accounting, and microeconomics, the three junior-year courses are listed here as recommended because they apply only to junior entry. At least 64 units must be completed in residence at Stern. Verified 2026-12-30","Calculus","Writing/Composition"],"recommendedCourses":["Statistics with Regression","Financial Accounting","Microeconomics"],"source":"https://bulletins.nyu.edu/undergraduate/business/admissions"},
  "new-york-university-4665a194-communications-genuine": {"requiredCourses":["Verified at the Steinhardt School level for the BS in Media, Culture, and Communication (MCC), NYU's communications major: MCC accepts external transfers for the fall semester only, external transfer enrollment is very competitive, and NYU publishes no minimum GPA and no required prerequisite courses for external MCC transfer applicants (the MCC core-course and 3.0 GPA expectations on the department page apply to internal NYU transfers). Fall deadline March 15; transfer credit for Steinhardt students may reach 72 credits. Verified 2026-12-30"],"recommendedCourses":[],"source":"https://steinhardt.nyu.edu/degree/bs-media-culture-and-communication/transfer-students","verified":false},
  "new-york-university-4665a194-nursing-genuine": {"requiredCourses":["Transfer condition — Meyers states no prerequisite courses are required for admission as a transfer student from an accredited two-year or four-year institution and publishes no minimum GPA; admitted students must complete liberal arts and science prerequisites before beginning nursing coursework. Fall deadline March 15, spring deadline October 15; a maximum of 64 credits may transfer and nursing courses are not eligible for transfer credit. Verified 2026-12-30"],"recommendedCourses":[],"source":"https://nursing.nyu.edu/academics/undergraduate/transfer?tgid=nyunursing-tabs-49486&tid=nyunursing-tabs-49486-1-eligibility"},
  "new-york-university-applied-physics-b-s-09d89f6e": {"requiredCourses":["Transfer condition — NYU reviews external transfer applicants holistically by school and program, Tandon asks for a strong academic record, and NYU publishes no minimum GPA and no major-specific required prerequisite course list for Tandon transfer admission. Fall deadline March 15, spring deadline October 15; transfer credit is capped at 64 credits. Verified 2026-12-30"],"recommendedCourses":[],"source":"https://engineering.nyu.edu/academics/programs/bachelor-science","verified":false},
  "new-york-university-biomolecular-science-b-s-0efa4abe": {"requiredCourses":["Transfer condition — NYU reviews external transfer applicants holistically by school and program, Tandon asks for a strong academic record, and NYU publishes no minimum GPA and no major-specific required prerequisite course list for Tandon transfer admission. Fall deadline March 15, spring deadline October 15; transfer credit is capped at 64 credits. Verified 2026-12-30"],"recommendedCourses":[],"source":"https://engineering.nyu.edu/academics/programs/bachelor-science","verified":false},
  "new-york-university-business-technology-management-b-s-16e26765": {"requiredCourses":["Transfer condition — NYU reviews external transfer applicants holistically by school and program, Tandon asks for a strong academic record, and NYU publishes no minimum GPA and no major-specific required prerequisite course list for Tandon transfer admission. Fall deadline March 15, spring deadline October 15; transfer credit is capped at 64 credits. Verified 2026-12-30"],"recommendedCourses":[],"source":"https://engineering.nyu.edu/academics/programs/bachelor-science","verified":false},
  "new-york-university-chemical-biomolecular-engineering-b-s-cc71227b": {"requiredCourses":["Transfer condition — NYU reviews external transfer applicants holistically by school and program, Tandon asks for a strong academic record, and NYU publishes no minimum GPA and no major-specific required prerequisite course list for Tandon transfer admission. Fall deadline March 15, spring deadline October 15; transfer credit is capped at 64 credits. Verified 2026-12-30"],"recommendedCourses":[],"source":"https://engineering.nyu.edu/academics/programs/bachelor-science","verified":false},
  "new-york-university-civil-engineering-b-s-8de46960": {"requiredCourses":["Transfer condition — NYU reviews external transfer applicants holistically by school and program, Tandon asks for a strong academic record, and NYU publishes no minimum GPA and no major-specific required prerequisite course list for Tandon transfer admission. Fall deadline March 15, spring deadline October 15; transfer credit is capped at 64 credits. Verified 2026-12-30"],"recommendedCourses":[],"source":"https://engineering.nyu.edu/academics/programs/bachelor-science","verified":false},
  "new-york-university-computer-engineering-b-s-79ae595b": {"requiredCourses":["Transfer condition — NYU reviews external transfer applicants holistically by school and program, Tandon asks for a strong academic record, and NYU publishes no minimum GPA and no major-specific required prerequisite course list for Tandon transfer admission. Fall deadline March 15, spring deadline October 15; transfer credit is capped at 64 credits. Verified 2026-12-30"],"recommendedCourses":[],"source":"https://engineering.nyu.edu/academics/programs/bachelor-science","verified":false},
  "new-york-university-computer-science-b-s-84682d50": {"requiredCourses":["Transfer condition — NYU reviews external transfer applicants holistically by school and program, Tandon asks for a strong academic record, and NYU publishes no minimum GPA and no major-specific required prerequisite course list for Tandon transfer admission. Fall deadline March 15, spring deadline October 15; transfer credit is capped at 64 credits. This is the Tandon BS, distinct from the CAS BA in Computer Science. Verified 2026-12-30"],"recommendedCourses":[],"source":"https://engineering.nyu.edu/academics/programs/bachelor-science","verified":false},
  "new-york-university-electrical-engineering-b-s-6a914556": {"requiredCourses":["Transfer condition — NYU reviews external transfer applicants holistically by school and program, Tandon asks for a strong academic record, and NYU publishes no minimum GPA and no major-specific required prerequisite course list for Tandon transfer admission. Fall deadline March 15, spring deadline October 15; transfer credit is capped at 64 credits. Verified 2026-12-30"],"recommendedCourses":[],"source":"https://engineering.nyu.edu/academics/programs/bachelor-science","verified":false},
  "new-york-university-electrical-computer-engineering-b-s-52a481ac": {"requiredCourses":["Transfer condition — NYU reviews external transfer applicants holistically by school and program, Tandon asks for a strong academic record, and NYU publishes no minimum GPA and no major-specific required prerequisite course list for Tandon transfer admission. Fall deadline March 15, spring deadline October 15; transfer credit is capped at 64 credits. Verified 2026-12-30"],"recommendedCourses":[],"source":"https://engineering.nyu.edu/academics/programs/bachelor-science","verified":false},
  "new-york-university-environmental-engineering-b-s-9fad8591": {"requiredCourses":["Transfer condition — NYU reviews external transfer applicants holistically by school and program, Tandon asks for a strong academic record, and NYU publishes no minimum GPA and no major-specific required prerequisite course list for Tandon transfer admission. Fall deadline March 15, spring deadline October 15; transfer credit is capped at 64 credits. This is a new Tandon BS whose first undergraduate cohort enrolled recently. Verified 2026-12-30"],"recommendedCourses":[],"source":"https://engineering.nyu.edu/academics/programs/bachelor-science","verified":false},
  "new-york-university-integrated-design-media-b-s-7a006fa8": {"requiredCourses":["Transfer condition — NYU reviews external transfer applicants holistically by school and program, Tandon asks for a strong academic record, and NYU publishes no minimum GPA and no major-specific required prerequisite course list for Tandon transfer admission. Fall deadline March 15, spring deadline October 15; transfer credit is capped at 64 credits. Verified 2026-12-30"],"recommendedCourses":[],"source":"https://engineering.nyu.edu/academics/programs/bachelor-science","verified":false},
  "new-york-university-mathematics-b-s-f719fe5f": {"requiredCourses":["Transfer condition — NYU reviews external transfer applicants holistically by school and program, Tandon asks for a strong academic record, and NYU publishes no minimum GPA and no major-specific required prerequisite course list for Tandon transfer admission. Fall deadline March 15, spring deadline October 15; transfer credit is capped at 64 credits. This is the Tandon BS, distinct from the CAS BA in Mathematics. Verified 2026-12-30"],"recommendedCourses":[],"source":"https://engineering.nyu.edu/academics/programs/bachelor-science","verified":false},
  "new-york-university-mathematics-physics-b-s-65b30815": {"requiredCourses":["Transfer condition — NYU reviews external transfer applicants holistically by school and program, Tandon asks for a strong academic record, and NYU publishes no minimum GPA and no major-specific required prerequisite course list for Tandon transfer admission. Fall deadline March 15, spring deadline October 15; transfer credit is capped at 64 credits. Verified 2026-12-30"],"recommendedCourses":[],"source":"https://engineering.nyu.edu/academics/programs/bachelor-science","verified":false},
  "new-york-university-mechanical-engineering-b-s-a19c5e19": {"requiredCourses":["Transfer condition — NYU reviews external transfer applicants holistically by school and program, Tandon asks for a strong academic record, and NYU publishes no minimum GPA and no major-specific required prerequisite course list for Tandon transfer admission. Fall deadline March 15, spring deadline October 15; transfer credit is capped at 64 credits. Verified 2026-12-30"],"recommendedCourses":[],"source":"https://engineering.nyu.edu/academics/programs/bachelor-science","verified":false},
  // UNC-Chapel Hill majors verified 2026-12-31 (admissions.unc.edu,
  // Kenan-Flagler, Gillings/SDIS, Nursing, Applied Sciences pages):
  // application-based programs publish their gates; College of Arts
  // and Sciences majors publish no major-specific prerequisite list,
  // so they carry verified:false (official confirmation needed).
  "unc-chapel-hill-d480815f-computer-science-genuine": {"requiredCourses":["Transfer condition — Computer Science (B.A. or B.S.) requires a separate application to the CS program before the major can be declared; transfer students begin in the College of Arts and Sciences and apply once eligible. Students are eligible to apply when currently enrolled in, or holding credit for, Data Structures (COMP 210) and one discrete mathematics course (COMP 283, MATH 381, or STOR 315), with a grade of C or better in both, and these courses may be completed at UNC after transferring. UNC publishes no minimum GPA for CS major admission on this page. Transfer credit for computer science courses almost always requires departmental re-evaluation with a syllabus and assignments, so equivalency should not be assumed. Checked against official sources on 2026-12-31."],"recommendedCourses":["Data Structures (COMP 210 equivalent)","Discrete Structures or Discrete Mathematics (COMP 283, MATH 381, or STOR 315 equivalent)","Introduction to Programming (COMP 110 equivalent)"],"source":"https://cs.unc.edu/undergraduate/undergraduate-program-faq/","sources":["https://cs.unc.edu/undergraduate/undergraduate-program-faq/","https://admissions.unc.edu/faqs/how-does-my-intended-major-affect-my-application/"]},
  "unc-chapel-hill-d480815f-data-science-genuine": {"requiredCourses":["Transfer condition — This is the B.S. in Data Science in the School of Data and Information Sciences, which requires application and acceptance. Applicants must complete a minimum of five of the seven listed prerequisites before applying, earn a minimum GPA of 3.000, and receive a grade of C or better in all prerequisite courses, so no single listed course is required of every applicant. Junior transfer students with more than 60 hours of transferable credit can apply directly and should plan to complete most, if not all, prerequisites before their first semester at UNC, except DATA 110, which must be completed within the first semester; sophomore transfer students with fewer than 60 hours apply to the College of Arts and Sciences and must spend at least one semester at UNC before applying to the major. Checked against official sources on 2026-12-31."],"recommendedCourses":["Introduction to Data Science (DATA 110 equivalent)","Calculus I (MATH 231 equivalent)","Calculus II (MATH 232 equivalent)","Linear Algebra for Applications (MATH 347 equivalent)","Foundations of Statistics and Data Science, Introduction to Programming, or Introduction to Scientific Programming (STOR 120, COMP 110, or COMP 116 equivalent)","Multivariable Calculus or Mathematics for Data Science (MATH 233 or MATH/STOR 235 equivalent)","Discrete Mathematics for Data Science, Discrete Structures, or Discrete Mathematics (STOR 315, COMP 283, or MATH 381 equivalent)"],"source":"https://sdis.unc.edu/academics/undergraduate/undergraduate-admissions/","sources":["https://sdis.unc.edu/academics/undergraduate/undergraduate-admissions/","https://admissions.unc.edu/apply/special-opportunities/data-science/"]},
  "unc-chapel-hill-d480815f-biomedical-engineering-genuine": {"requiredCourses":["Transfer condition — Biomedical Engineering is a joint UNC-Chapel Hill and NC State program, and admission to UNC does not guarantee admission to the program; each class at each school is limited to 80 students. Transfer applicants must complete equivalents of the listed courses and an essay to be eligible: Calculus 1 and 2, Chemistry 1, and Physics 1 (Mechanics) with a grade of C or better, and first-year English with a grade of C- or better, with prerequisite courses completed within 10 years prior to enrollment. UNC publishes no minimum GPA for this program, and meeting the minimum grades does not guarantee admission. Most transfer students require five to six semesters after transferring to complete the program, and applicants denied direct admission may still matriculate into the College of Arts and Sciences in another major. Checked against official sources on 2026-12-31.","Calculus I (MATH 231 equivalent)","Calculus II (MATH 232 equivalent)","General Chemistry I with lab (CHEM 101/101L equivalent)","Introductory Calculus-based Mechanics and Relativity (PHYS 118 equivalent)","English Composition and Rhetoric (ENGL 105 equivalent)"],"recommendedCourses":[],"source":"https://bme.unc.edu/undergraduate/undergraduate-admissions/","sources":["https://bme.unc.edu/undergraduate/undergraduate-admissions/"]},
  "unc-chapel-hill-d480815f-business-administration-genuine": {"requiredCourses":["Transfer condition — Business Administration (B.S.B.A.) is the single undergraduate business major at the Kenan-Flagler Business School; Finance, Marketing, and similar fields are areas of emphasis within it, not separate majors. Direct-admit transfer consideration is limited to students entering UNC as juniors with a minimum of 60 credit hours after two years at another institution, who select the Business Administration program type in the transfer application and complete supplemental requirements including an additional essay and resume; sophomore entrants must use the internal admissions process. Applicants should plan to complete most, if not all, of the listed business prerequisites before their first semester at UNC, except BUSI 100, which must be completed within the first semester at UNC, and progress and performance in the prerequisites are part of the supplemental review. UNC publishes no minimum GPA for direct transfer admission on this page, the direct transfer admit rate ranges from 8 to 10 percent, and applicants not admitted to business may still receive general admission to the College of Arts and Sciences. Checked against official sources on 2026-12-31."],"recommendedCourses":["Calculus (MATH 152, MATH 231, or STOR 113 equivalent)","Introduction to Statistics (STOR 155 equivalent)","Introduction to Economics (ECON 101 equivalent)","Introduction to Business: People, Profit, Planet, and Purpose (BUSI 100 equivalent)"],"source":"https://www.kenan-flagler.unc.edu/programs/undergraduate-business/admissions/transfer-students/","sources":["https://www.kenan-flagler.unc.edu/programs/undergraduate-business/admissions/transfer-students/","https://catalog.unc.edu/undergraduate/programs-study/"]},
  "unc-chapel-hill-d480815f-nursing-genuine": {"requiredCourses":["Transfer condition — Nursing (B.S.N.) is a five-semester program for first-degree applicants in the School of Nursing, and admission is competitive and not guaranteed by admission to UNC. Applicants need a minimum cumulative GPA of 2.8 and at least 60 credit hours earned before beginning the program, with a grade of B or better in both anatomy and physiology courses and microbiology within five years of the application deadline, and a grade of C or better in general psychology and statistics within ten years. At least three of the key science prerequisites, one of which must be Anatomy and Physiology I, must be completed by the application deadline, and all general education and nursing science prerequisites must be on track for completion by the end of the spring semester before the program begins; the full anatomy and physiology sequence must be taken at the same institution or as separate complete anatomy and physiology courses. Checked against official sources on 2026-12-31.","Fundamentals of Human Anatomy and Physiology with lab (BIOL 252/252L equivalent)","Advanced Human Anatomy and Physiology with lab (BIOL 253/253L equivalent)","Introductory Medical Microbiology with lab (MCRO 251 equivalent)","General Psychology (PSYC 101 equivalent)","Statistics (STOR 120, 151, or 155 equivalent)","Principles of Biology with lab (BIOL 101/101L equivalent)","General Chemistry I with lab or Introduction to Biochemistry I (CHEM 101/101L or BIOC 107 equivalent)","General Chemistry II with lab or Introduction to Biochemistry II (CHEM 102/102L or BIOC 108 equivalent)"],"recommendedCourses":[],"source":"https://nursing.unc.edu/wp-content/uploads/2025/02/Proposed-Course-Evaluation-Worksheet-Fillable.pdf","sources":["https://nursing.unc.edu/wp-content/uploads/2025/02/Proposed-Course-Evaluation-Worksheet-Fillable.pdf","https://nursing.unc.edu/programs/bachelor-of-science-in-nursing/prerequisites"]},
  "unc-chapel-hill-applied-sciences-bs-materials-engineering-tr-3f4b2a36": {"requiredCourses":["Transfer condition — Applied Sciences (B.S.) is a single major with materials engineering and environmental engineering tracks, and this entry is for the materials engineering track; admission to UNC does not guarantee admission to the program, which is available only to students planning to graduate in spring 2028 or later. Sophomore transfer applicants should complete equivalents of the listed courses, while junior applicants should additionally complete Calculus II, General Chemistry II with lab, and calculus-based electromagnetism before applying, and English Composition and Rhetoric is recommended for transfer applicants but not required. Students who transfer before completing the prerequisites for their class standing are not yet eligible to apply to the major, although they may matriculate into the College of Arts and Sciences in another major and reapply in a later cycle. UNC publishes no minimum GPA for this program. Checked against official sources on 2026-12-31.","Calculus of Functions of One Variable I (MATH 231 equivalent)","General Descriptive Chemistry I with lab (CHEM 101/101L equivalent)","Introductory Calculus-based Mechanics and Relativity (PHYS 118 equivalent)"],"recommendedCourses":["English Composition and Rhetoric (ENGL 105 equivalent)","Calculus of Functions of One Variable II (MATH 232 equivalent)","General Descriptive Chemistry II with lab (CHEM 102/102L equivalent)","Introductory Calculus-based Electromagnetism and Quanta (PHYS 119 equivalent)"],"source":"https://aps.unc.edu/undergraduate-major/admission/","sources":["https://aps.unc.edu/undergraduate-major/admission/"]},
  "unc-chapel-hill-applied-sciences-bs-environmental-engineerin-f7063eb8": {"requiredCourses":["Transfer condition — Applied Sciences (B.S.) is a single major with materials engineering and environmental engineering tracks, and this entry is for the environmental engineering track; admission to UNC does not guarantee admission to the program, which is available only to students planning to graduate in spring 2028 or later. Sophomore transfer applicants should complete equivalents of the listed courses, while junior applicants should additionally complete Calculus II, General Chemistry II with lab, and calculus-based electromagnetism before applying, and English Composition and Rhetoric is recommended for transfer applicants but not required. Students who transfer before completing the prerequisites for their class standing are not yet eligible to apply to the major, although they may matriculate into the College of Arts and Sciences in another major and reapply in a later cycle. UNC publishes no minimum GPA for this program. Checked against official sources on 2026-12-31.","Calculus of Functions of One Variable I (MATH 231 equivalent)","General Descriptive Chemistry I with lab (CHEM 101/101L equivalent)","Introductory Calculus-based Mechanics and Relativity (PHYS 118 equivalent)"],"recommendedCourses":["English Composition and Rhetoric (ENGL 105 equivalent)","Calculus of Functions of One Variable II (MATH 232 equivalent)","General Descriptive Chemistry II with lab (CHEM 102/102L equivalent)","Introductory Calculus-based Electromagnetism and Quanta (PHYS 119 equivalent)"],"source":"https://aps.unc.edu/undergraduate-major/admission/","sources":["https://aps.unc.edu/undergraduate-major/admission/"]},
  "unc-chapel-hill-d480815f-economics-genuine": {"requiredCourses":["Transfer condition — Students begin in the College of Arts and Sciences and declare a major by the end of the second year, while Computer Science, Biomedical Engineering, and professional-school majors require a separate application; Economics (B.A. or B.S.) is declared through the College rather than admitted as a direct transfer program. UNC publishes no major-specific prerequisite course list and no minimum GPA for transfer admission to this major, so required preparation courses cannot be confirmed from official sources and this entry should be treated as needing official confirmation before relying on it. Because this is a sequential subject, students entering with junior standing should expect prerequisite sequences in the major to affect time to degree even though UNC publishes no transfer course list."],"recommendedCourses":[],"source":"https://admissions.unc.edu/faqs/how-does-my-intended-major-affect-my-application/","sources":["https://admissions.unc.edu/faqs/how-does-my-intended-major-affect-my-application/","https://catalog.unc.edu/undergraduate/programs-study/"],"verified":false},
  "unc-chapel-hill-d480815f-psychology-genuine": {"requiredCourses":["Transfer condition — Students begin in the College of Arts and Sciences and declare a major by the end of the second year, while Computer Science, Biomedical Engineering, and professional-school majors require a separate application; Psychology (B.A. or B.S.) is declared through the College rather than admitted as a direct transfer program. UNC publishes no major-specific prerequisite course list and no minimum GPA for transfer admission to this major, so required preparation courses cannot be confirmed from official sources and this entry should be treated as needing official confirmation before relying on it."],"recommendedCourses":[],"source":"https://admissions.unc.edu/faqs/how-does-my-intended-major-affect-my-application/","sources":["https://admissions.unc.edu/faqs/how-does-my-intended-major-affect-my-application/","https://catalog.unc.edu/undergraduate/programs-study/"],"verified":false},
  "unc-chapel-hill-d480815f-political-science-genuine": {"requiredCourses":["Transfer condition — Students begin in the College of Arts and Sciences and declare a major by the end of the second year, while Computer Science, Biomedical Engineering, and professional-school majors require a separate application; Political Science (B.A.) is declared through the College rather than admitted as a direct transfer program. UNC publishes no major-specific prerequisite course list and no minimum GPA for transfer admission to this major, so required preparation courses cannot be confirmed from official sources and this entry should be treated as needing official confirmation before relying on it."],"recommendedCourses":[],"source":"https://admissions.unc.edu/faqs/how-does-my-intended-major-affect-my-application/","sources":["https://admissions.unc.edu/faqs/how-does-my-intended-major-affect-my-application/","https://catalog.unc.edu/undergraduate/programs-study/"],"verified":false},
  "unc-chapel-hill-d480815f-sociology-genuine": {"requiredCourses":["Transfer condition — Students begin in the College of Arts and Sciences and declare a major by the end of the second year, while Computer Science, Biomedical Engineering, and professional-school majors require a separate application; Sociology (B.A.) is declared through the College rather than admitted as a direct transfer program. UNC publishes no major-specific prerequisite course list and no minimum GPA for transfer admission to this major, so required preparation courses cannot be confirmed from official sources and this entry should be treated as needing official confirmation before relying on it."],"recommendedCourses":[],"source":"https://admissions.unc.edu/faqs/how-does-my-intended-major-affect-my-application/","sources":["https://admissions.unc.edu/faqs/how-does-my-intended-major-affect-my-application/","https://catalog.unc.edu/undergraduate/programs-study/"],"verified":false},
  "unc-chapel-hill-d480815f-history-genuine": {"requiredCourses":["Transfer condition — Students begin in the College of Arts and Sciences and declare a major by the end of the second year, while Computer Science, Biomedical Engineering, and professional-school majors require a separate application; History (B.A.) is declared through the College rather than admitted as a direct transfer program. UNC publishes no major-specific prerequisite course list and no minimum GPA for transfer admission to this major, so required preparation courses cannot be confirmed from official sources and this entry should be treated as needing official confirmation before relying on it."],"recommendedCourses":[],"source":"https://admissions.unc.edu/faqs/how-does-my-intended-major-affect-my-application/","sources":["https://admissions.unc.edu/faqs/how-does-my-intended-major-affect-my-application/","https://catalog.unc.edu/undergraduate/programs-study/"],"verified":false},
  "unc-chapel-hill-d480815f-english-genuine": {"requiredCourses":["Transfer condition — Students begin in the College of Arts and Sciences and declare a major by the end of the second year, while Computer Science, Biomedical Engineering, and professional-school majors require a separate application; English and Comparative Literature (B.A., UNC's official major name) is declared through the College rather than admitted as a direct transfer program. UNC publishes no major-specific prerequisite course list and no minimum GPA for transfer admission to this major, so required preparation courses cannot be confirmed from official sources and this entry should be treated as needing official confirmation before relying on it."],"recommendedCourses":[],"source":"https://admissions.unc.edu/faqs/how-does-my-intended-major-affect-my-application/","sources":["https://admissions.unc.edu/faqs/how-does-my-intended-major-affect-my-application/","https://catalog.unc.edu/undergraduate/programs-study/"],"verified":false},
  "unc-chapel-hill-d480815f-communications-genuine": {"requiredCourses":["Transfer condition — Students begin in the College of Arts and Sciences and declare a major by the end of the second year, while Computer Science, Biomedical Engineering, and professional-school majors require a separate application; Communication Studies (B.A., UNC's official major name; Media and Journalism in the Hussman School is a separate application major) is declared through the College rather than admitted as a direct transfer program. UNC publishes no major-specific prerequisite course list and no minimum GPA for transfer admission to this major, so required preparation courses cannot be confirmed from official sources and this entry should be treated as needing official confirmation before relying on it."],"recommendedCourses":[],"source":"https://admissions.unc.edu/faqs/how-does-my-intended-major-affect-my-application/","sources":["https://admissions.unc.edu/faqs/how-does-my-intended-major-affect-my-application/","https://catalog.unc.edu/undergraduate/programs-study/"],"verified":false},
  "unc-chapel-hill-d480815f-biology-genuine": {"requiredCourses":["Transfer condition — Students begin in the College of Arts and Sciences and declare a major by the end of the second year, while Computer Science, Biomedical Engineering, and professional-school majors require a separate application; Biology (B.A. or B.S.) is declared through the College rather than admitted as a direct transfer program. UNC publishes no major-specific prerequisite course list and no minimum GPA for transfer admission to this major, so required preparation courses cannot be confirmed from official sources and this entry should be treated as needing official confirmation before relying on it. Because this is a sequential subject, students entering with junior standing should expect prerequisite sequences in the major to affect time to degree even though UNC publishes no transfer course list."],"recommendedCourses":[],"source":"https://admissions.unc.edu/faqs/how-does-my-intended-major-affect-my-application/","sources":["https://admissions.unc.edu/faqs/how-does-my-intended-major-affect-my-application/","https://catalog.unc.edu/undergraduate/programs-study/"],"verified":false},
  "unc-chapel-hill-d480815f-chemistry-genuine": {"requiredCourses":["Transfer condition — Students begin in the College of Arts and Sciences and declare a major by the end of the second year, while Computer Science, Biomedical Engineering, and professional-school majors require a separate application; Chemistry (B.A. or B.S.) is declared through the College rather than admitted as a direct transfer program. UNC publishes no major-specific prerequisite course list and no minimum GPA for transfer admission to this major, so required preparation courses cannot be confirmed from official sources and this entry should be treated as needing official confirmation before relying on it. Because this is a sequential subject, students entering with junior standing should expect prerequisite sequences in the major to affect time to degree even though UNC publishes no transfer course list."],"recommendedCourses":[],"source":"https://admissions.unc.edu/faqs/how-does-my-intended-major-affect-my-application/","sources":["https://admissions.unc.edu/faqs/how-does-my-intended-major-affect-my-application/","https://catalog.unc.edu/undergraduate/programs-study/"],"verified":false},
  "unc-chapel-hill-d480815f-physics-genuine": {"requiredCourses":["Transfer condition — Students begin in the College of Arts and Sciences and declare a major by the end of the second year, while Computer Science, Biomedical Engineering, and professional-school majors require a separate application; Physics (B.A. or B.S.) is declared through the College rather than admitted as a direct transfer program. UNC publishes no major-specific prerequisite course list and no minimum GPA for transfer admission to this major, so required preparation courses cannot be confirmed from official sources and this entry should be treated as needing official confirmation before relying on it. Because this is a sequential subject, students entering with junior standing should expect prerequisite sequences in the major to affect time to degree even though UNC publishes no transfer course list."],"recommendedCourses":[],"source":"https://admissions.unc.edu/faqs/how-does-my-intended-major-affect-my-application/","sources":["https://admissions.unc.edu/faqs/how-does-my-intended-major-affect-my-application/","https://catalog.unc.edu/undergraduate/programs-study/"],"verified":false},
  "unc-chapel-hill-d480815f-mathematics-genuine": {"requiredCourses":["Transfer condition — Students begin in the College of Arts and Sciences and declare a major by the end of the second year, while Computer Science, Biomedical Engineering, and professional-school majors require a separate application; Mathematics (B.A. or B.S.) is declared through the College rather than admitted as a direct transfer program. UNC publishes no major-specific prerequisite course list and no minimum GPA for transfer admission to this major, so required preparation courses cannot be confirmed from official sources and this entry should be treated as needing official confirmation before relying on it. Because this is a sequential subject, students entering with junior standing should expect prerequisite sequences in the major to affect time to degree even though UNC publishes no transfer course list."],"recommendedCourses":[],"source":"https://admissions.unc.edu/faqs/how-does-my-intended-major-affect-my-application/","sources":["https://admissions.unc.edu/faqs/how-does-my-intended-major-affect-my-application/","https://catalog.unc.edu/undergraduate/programs-study/"],"verified":false},
  "unc-chapel-hill-d480815f-statistics-genuine": {"requiredCourses":["Transfer condition — Students begin in the College of Arts and Sciences and declare a major by the end of the second year, while Computer Science, Biomedical Engineering, and professional-school majors require a separate application; Statistics and Analytics (B.S., UNC's official major name) is declared through the College rather than admitted as a direct transfer program. UNC publishes no major-specific prerequisite course list and no minimum GPA for transfer admission to this major, so required preparation courses cannot be confirmed from official sources and this entry should be treated as needing official confirmation before relying on it. Because this is a sequential subject, students entering with junior standing should expect prerequisite sequences in the major to affect time to degree even though UNC publishes no transfer course list."],"recommendedCourses":[],"source":"https://admissions.unc.edu/faqs/how-does-my-intended-major-affect-my-application/","sources":["https://admissions.unc.edu/faqs/how-does-my-intended-major-affect-my-application/","https://catalog.unc.edu/undergraduate/programs-study/"],"verified":false},
  "unc-chapel-hill-d480815f-philosophy-genuine": {"requiredCourses":["Transfer condition — Students begin in the College of Arts and Sciences and declare a major by the end of the second year, while Computer Science, Biomedical Engineering, and professional-school majors require a separate application; Philosophy (B.A.) is declared through the College rather than admitted as a direct transfer program. UNC publishes no major-specific prerequisite course list and no minimum GPA for transfer admission to this major, so required preparation courses cannot be confirmed from official sources and this entry should be treated as needing official confirmation before relying on it."],"recommendedCourses":[],"source":"https://admissions.unc.edu/faqs/how-does-my-intended-major-affect-my-application/","sources":["https://admissions.unc.edu/faqs/how-does-my-intended-major-affect-my-application/","https://catalog.unc.edu/undergraduate/programs-study/"],"verified":false},
  "unc-chapel-hill-d480815f-management-genuine": {"requiredCourses":["Transfer condition — Students begin in the College of Arts and Sciences and declare a major by the end of the second year, while Computer Science, Biomedical Engineering, and professional-school majors require a separate application; Management and Society (B.A., a College of Arts and Sciences major and not the Kenan-Flagler business major) is declared through the College rather than admitted as a direct transfer program. UNC publishes no major-specific prerequisite course list and no minimum GPA for transfer admission to this major, so required preparation courses cannot be confirmed from official sources and this entry should be treated as needing official confirmation before relying on it."],"recommendedCourses":[],"source":"https://admissions.unc.edu/faqs/how-does-my-intended-major-affect-my-application/","sources":["https://admissions.unc.edu/faqs/how-does-my-intended-major-affect-my-application/","https://catalog.unc.edu/undergraduate/programs-study/"],"verified":false},
  // UW-Madison majors verified 2026-12-31 (admissions.wisc.edu,
  // guide.wisc.edu, Wisconsin School of Business, Nursing): transfer
  // admission requirements are the same regardless of major and
  // Letters & Science students enter undeclared, with declaration
  // conditions published per major; College of Engineering majors
  // publish guidelines only, so they carry verified:false.
  "uw-madison-951baa16-computer-science-genuine": {"requiredCourses":["Transfer condition — UW-Madison transfer admission is university-wide and holistic with no published minimum GPA; applicants need at least 24 transferable semester credits completed or in progress (AP/IB/CLEP do not count toward the 24). The official major name is Computer Sciences in the College of Letters & Science, where students enter undeclared and declare later. Declaration is not a transfer-admission requirement, but it requires credit for COMP SCI 300 and MATH 222, a grade of BC or higher in an introductory programming course taken at UW-Madison (COMP SCI 300, COMP SCI/E C E 354, or COMP SCI 400), and at least a 2.250 GPA on major-declaration coursework counting UW-Madison courses only, so equivalent courses taken before transfer do not by themselves satisfy the UW-Madison programming grade condition. Checked against official sources on 2026-12-31."],"recommendedCourses":["Calculus II (MATH 222 equivalent)","Introductory programming (COMP SCI 300 equivalent)","Discrete mathematics (COMP SCI/MATH 240 equivalent)"],"source":"https://guide.wisc.edu/undergraduate/letters-science/computer-sciences/computer-sciences-bs/","sources":["https://guide.wisc.edu/undergraduate/letters-science/computer-sciences/computer-sciences-bs/","https://admissions.wisc.edu/apply-as-a-transfer"]},
  "uw-madison-951baa16-data-science-genuine": {"requiredCourses":["Transfer condition — UW-Madison transfer admission is university-wide and holistic with no published minimum GPA; applicants need at least 24 transferable semester credits completed or in progress (AP/IB/CLEP do not count toward the 24). Data Science is a Letters & Science major declared after admission, not a direct transfer-admission major. Declaration requires fewer than 86 credits and attending a data science major declaration event; students may declare in their first semester on campus without an established GPA, and once UW-Madison courses are completed a 2.000 GPA is required on major coursework, upper-level major work, or listed preparatory courses. Checked against official sources on 2026-12-31."],"recommendedCourses":["Calculus I (MATH 221 equivalent)","Calculus II (MATH 222 equivalent)","Introductory programming (COMP SCI 200 or 300 equivalent)","Introductory statistics / data modeling (STAT 240 equivalent)"],"source":"https://guide.wisc.edu/undergraduate/letters-science/statistics/data-science-bs/data-science-bs.pdf","sources":["https://guide.wisc.edu/undergraduate/letters-science/statistics/data-science-bs/data-science-bs.pdf","https://admissions.wisc.edu/apply-as-a-transfer"]},
  "uw-madison-computer-engineering-678d7829": {"requiredCourses":["Transfer condition — UW-Madison transfer admission is university-wide and holistic with no published minimum GPA; applicants need at least 24 transferable semester credits completed or in progress (AP/IB/CLEP do not count toward the 24). The official degree is the Computer Engineering, BS in the College of Engineering, which reviews transfer applicants competitively by intended major; applicants name an engineering major as first choice and a major outside Engineering as the alternate. The college publishes preparation guidelines rather than a major-specific required-course list: strong applicants generally complete calculus, chemistry with lab, calculus-based physics with lab, calculus-based statistics, and computer programming, typically with at least a 3.0 cumulative GPA (most successful applicants fall between 3.2 and 4.0) and grades of B or higher across mathematics, science, and engineering courses. Because no official major-specific prerequisite list is published, treat the preparation areas as competitive expectations to confirm with the college, not as guaranteed admission requirements."],"recommendedCourses":["Calculus sequence (MATH 221/222/234 equivalent)","General chemistry with lab","Calculus-based physics with lab (PHYSICS 201/202 equivalent)","Calculus-based statistics (STAT 324 equivalent)","Computer programming","English composition (Communication Part A equivalent)","Introduction to engineering"],"source":"https://engineering.wisc.edu/admissions/undergraduate/transfer-from-off-campus","sources":["https://engineering.wisc.edu/admissions/undergraduate/transfer-from-off-campus","https://admissions.wisc.edu/apply-as-a-transfer"],"verified":false},
  "uw-madison-electrical-engineering-a120db05": {"requiredCourses":["Transfer condition — UW-Madison transfer admission is university-wide and holistic with no published minimum GPA; applicants need at least 24 transferable semester credits completed or in progress (AP/IB/CLEP do not count toward the 24). The official degree is the Electrical Engineering, BS in the College of Engineering, which reviews transfer applicants competitively by intended major; applicants name an engineering major as first choice and a major outside Engineering as the alternate. The college publishes preparation guidelines rather than a major-specific required-course list: strong applicants generally complete calculus, chemistry with lab, calculus-based physics with lab, calculus-based statistics, and computer programming, typically with at least a 3.0 cumulative GPA (most successful applicants fall between 3.2 and 4.0) and grades of B or higher across mathematics, science, and engineering courses. Because no official major-specific prerequisite list is published, treat the preparation areas as competitive expectations to confirm with the college, not as guaranteed admission requirements."],"recommendedCourses":["Calculus sequence (MATH 221/222/234 equivalent)","General chemistry with lab","Calculus-based physics with lab (PHYSICS 201/202 equivalent)","Calculus-based statistics (STAT 324 equivalent)","Computer programming","English composition (Communication Part A equivalent)","Introduction to engineering"],"source":"https://engineering.wisc.edu/admissions/undergraduate/transfer-from-off-campus","sources":["https://engineering.wisc.edu/admissions/undergraduate/transfer-from-off-campus","https://admissions.wisc.edu/apply-as-a-transfer"],"verified":false},
  "uw-madison-mechanical-engineering-67cfae52": {"requiredCourses":["Transfer condition — UW-Madison transfer admission is university-wide and holistic with no published minimum GPA; applicants need at least 24 transferable semester credits completed or in progress (AP/IB/CLEP do not count toward the 24). The official degree is the Mechanical Engineering, BS in the College of Engineering, which reviews transfer applicants competitively by intended major; applicants name an engineering major as first choice and a major outside Engineering as the alternate. The college publishes preparation guidelines rather than a major-specific required-course list: strong applicants generally complete calculus, chemistry with lab, calculus-based physics with lab, calculus-based statistics, and computer programming, typically with at least a 3.0 cumulative GPA (most successful applicants fall between 3.2 and 4.0) and grades of B or higher across mathematics, science, and engineering courses. Because no official major-specific prerequisite list is published, treat the preparation areas as competitive expectations to confirm with the college, not as guaranteed admission requirements."],"recommendedCourses":["Calculus sequence (MATH 221/222/234 equivalent)","General chemistry with lab","Calculus-based physics with lab (PHYSICS 201/202 equivalent)","Calculus-based statistics (STAT 324 equivalent)","Computer programming","English composition (Communication Part A equivalent)","Introduction to engineering"],"source":"https://engineering.wisc.edu/admissions/undergraduate/transfer-from-off-campus","sources":["https://engineering.wisc.edu/admissions/undergraduate/transfer-from-off-campus","https://admissions.wisc.edu/apply-as-a-transfer"],"verified":false},
  "uw-madison-civil-engineering-7d6fad55": {"requiredCourses":["Transfer condition — UW-Madison transfer admission is university-wide and holistic with no published minimum GPA; applicants need at least 24 transferable semester credits completed or in progress (AP/IB/CLEP do not count toward the 24). The official degree is the Civil Engineering, BS in the College of Engineering, which reviews transfer applicants competitively by intended major; applicants name an engineering major as first choice and a major outside Engineering as the alternate. The college publishes preparation guidelines rather than a major-specific required-course list: strong applicants generally complete calculus, chemistry with lab, calculus-based physics with lab, calculus-based statistics, and computer programming, typically with at least a 3.0 cumulative GPA (most successful applicants fall between 3.2 and 4.0) and grades of B or higher across mathematics, science, and engineering courses. Because no official major-specific prerequisite list is published, treat the preparation areas as competitive expectations to confirm with the college, not as guaranteed admission requirements."],"recommendedCourses":["Calculus sequence (MATH 221/222/234 equivalent)","General chemistry with lab","Calculus-based physics with lab (PHYSICS 201/202 equivalent)","Calculus-based statistics (STAT 324 equivalent)","Computer programming","English composition (Communication Part A equivalent)","Introduction to engineering"],"source":"https://engineering.wisc.edu/admissions/undergraduate/transfer-from-off-campus","sources":["https://engineering.wisc.edu/admissions/undergraduate/transfer-from-off-campus","https://admissions.wisc.edu/apply-as-a-transfer"],"verified":false},
  "uw-madison-chemical-engineering-bb9f2af7": {"requiredCourses":["Transfer condition — UW-Madison transfer admission is university-wide and holistic with no published minimum GPA; applicants need at least 24 transferable semester credits completed or in progress (AP/IB/CLEP do not count toward the 24). The official degree is the Chemical Engineering, BS in the College of Engineering, which reviews transfer applicants competitively by intended major; applicants name an engineering major as first choice and a major outside Engineering as the alternate. The college publishes preparation guidelines rather than a major-specific required-course list: strong applicants generally complete calculus, chemistry with lab, calculus-based physics with lab, calculus-based statistics, and computer programming, typically with at least a 3.0 cumulative GPA (most successful applicants fall between 3.2 and 4.0) and grades of B or higher across mathematics, science, and engineering courses. Because no official major-specific prerequisite list is published, treat the preparation areas as competitive expectations to confirm with the college, not as guaranteed admission requirements."],"recommendedCourses":["Calculus sequence (MATH 221/222/234 equivalent)","General chemistry with lab","Calculus-based physics with lab (PHYSICS 201/202 equivalent)","Calculus-based statistics (STAT 324 equivalent)","Computer programming","English composition (Communication Part A equivalent)","Introduction to engineering"],"source":"https://engineering.wisc.edu/admissions/undergraduate/transfer-from-off-campus","sources":["https://engineering.wisc.edu/admissions/undergraduate/transfer-from-off-campus","https://admissions.wisc.edu/apply-as-a-transfer"],"verified":false},
  "uw-madison-biomedical-engineering-c822ee39": {"requiredCourses":["Transfer condition — UW-Madison transfer admission is university-wide and holistic with no published minimum GPA; applicants need at least 24 transferable semester credits completed or in progress (AP/IB/CLEP do not count toward the 24). The official degree is the Biomedical Engineering, BS in the College of Engineering, which reviews transfer applicants competitively by intended major; applicants name an engineering major as first choice and a major outside Engineering as the alternate. The college publishes preparation guidelines rather than a major-specific required-course list: strong applicants generally complete calculus, chemistry with lab, calculus-based physics with lab, calculus-based statistics, and computer programming, typically with at least a 3.0 cumulative GPA (most successful applicants fall between 3.2 and 4.0) and grades of B or higher across mathematics, science, and engineering courses. Because no official major-specific prerequisite list is published, treat the preparation areas as competitive expectations to confirm with the college, not as guaranteed admission requirements."],"recommendedCourses":["Calculus sequence (MATH 221/222/234 equivalent)","General chemistry with lab","Calculus-based physics with lab (PHYSICS 201/202 equivalent)","Calculus-based statistics (STAT 324 equivalent)","Computer programming","English composition (Communication Part A equivalent)","Introduction to engineering"],"source":"https://engineering.wisc.edu/admissions/undergraduate/transfer-from-off-campus","sources":["https://engineering.wisc.edu/admissions/undergraduate/transfer-from-off-campus","https://admissions.wisc.edu/apply-as-a-transfer"],"verified":false},
  "uw-madison-industrial-engineering-a288a9b8": {"requiredCourses":["Transfer condition — UW-Madison transfer admission is university-wide and holistic with no published minimum GPA; applicants need at least 24 transferable semester credits completed or in progress (AP/IB/CLEP do not count toward the 24). The official degree is the Industrial Engineering, BS in the College of Engineering, which reviews transfer applicants competitively by intended major; applicants name an engineering major as first choice and a major outside Engineering as the alternate. The college publishes preparation guidelines rather than a major-specific required-course list: strong applicants generally complete calculus, chemistry with lab, calculus-based physics with lab, calculus-based statistics, and computer programming, typically with at least a 3.0 cumulative GPA (most successful applicants fall between 3.2 and 4.0) and grades of B or higher across mathematics, science, and engineering courses. Because no official major-specific prerequisite list is published, treat the preparation areas as competitive expectations to confirm with the college, not as guaranteed admission requirements."],"recommendedCourses":["Calculus sequence (MATH 221/222/234 equivalent)","General chemistry with lab","Calculus-based physics with lab (PHYSICS 201/202 equivalent)","Calculus-based statistics (STAT 324 equivalent)","Computer programming","English composition (Communication Part A equivalent)","Introduction to engineering"],"source":"https://engineering.wisc.edu/admissions/undergraduate/transfer-from-off-campus","sources":["https://engineering.wisc.edu/admissions/undergraduate/transfer-from-off-campus","https://admissions.wisc.edu/apply-as-a-transfer"],"verified":false},
  "uw-madison-951baa16-aerospace-engineering-genuine": {"requiredCourses":["Transfer condition — UW-Madison transfer admission is university-wide and holistic with no published minimum GPA; applicants need at least 24 transferable semester credits completed or in progress (AP/IB/CLEP do not count toward the 24). The official degree is the Aerospace Engineering, BS in the College of Engineering, which reviews transfer applicants competitively by intended major; applicants name an engineering major as first choice and a major outside Engineering as the alternate. The college publishes preparation guidelines rather than a major-specific required-course list: strong applicants generally complete calculus, chemistry with lab, calculus-based physics with lab, calculus-based statistics, and computer programming, typically with at least a 3.0 cumulative GPA (most successful applicants fall between 3.2 and 4.0) and grades of B or higher across mathematics, science, and engineering courses. Because no official major-specific prerequisite list is published, treat the preparation areas as competitive expectations to confirm with the college, not as guaranteed admission requirements."],"recommendedCourses":["Calculus sequence (MATH 221/222/234 equivalent)","General chemistry with lab","Calculus-based physics with lab (PHYSICS 201/202 equivalent)","Calculus-based statistics (STAT 324 equivalent)","Computer programming","English composition (Communication Part A equivalent)","Introduction to engineering"],"source":"https://engineering.wisc.edu/admissions/undergraduate/transfer-from-off-campus","sources":["https://engineering.wisc.edu/admissions/undergraduate/transfer-from-off-campus","https://admissions.wisc.edu/apply-as-a-transfer"],"verified":false},
  "uw-madison-951baa16-finance-genuine": {"requiredCourses":["Transfer condition — UW-Madison transfer admission is university-wide and holistic with no published minimum GPA; applicants need at least 24 transferable semester credits completed or in progress (AP/IB/CLEP do not count toward the 24). The official degree is the Business: Finance, Investment, and Banking BBA in the Wisconsin School of Business. Most transfer students are not admitted directly to the business school: only fall transfers from Universities of Wisconsin, Wisconsin Technical College, or Wisconsin Tribal College campuses may apply for direct transfer with a separate pre-business application, while other transfers must first enroll at UW-Madison, complete at least 12 in-residence credits, and then compete in the one-attempt pre-business application, which requires at least a 3.0 UW-Madison GPA and the three prerequisite areas of communications, calculus, and economics. Checked against official sources on 2026-12-31."],"recommendedCourses":["Communications / English composition","Calculus (MATH 211 or 221 equivalent)","Principles of microeconomics or macroeconomics"],"source":"https://business.wisc.edu/undergraduate/admissions/transfer-students","sources":["https://business.wisc.edu/undergraduate/admissions/transfer-students","https://admissions.wisc.edu/apply-as-a-transfer","https://business.wisc.edu/undergraduate/admissions/pre-business-policies","https://guide.wisc.edu/explore-majors"]},
  "uw-madison-951baa16-accounting-genuine": {"requiredCourses":["Transfer condition — UW-Madison transfer admission is university-wide and holistic with no published minimum GPA; applicants need at least 24 transferable semester credits completed or in progress (AP/IB/CLEP do not count toward the 24). The official degree is the Business: Accounting BBA in the Wisconsin School of Business. Most transfer students are not admitted directly to the business school: only fall transfers from Universities of Wisconsin, Wisconsin Technical College, or Wisconsin Tribal College campuses may apply for direct transfer with a separate pre-business application, while other transfers must first enroll at UW-Madison, complete at least 12 in-residence credits, and then compete in the one-attempt pre-business application, which requires at least a 3.0 UW-Madison GPA and the three prerequisite areas of communications, calculus, and economics. Checked against official sources on 2026-12-31."],"recommendedCourses":["Communications / English composition","Calculus (MATH 211 or 221 equivalent)","Principles of microeconomics or macroeconomics"],"source":"https://business.wisc.edu/undergraduate/admissions/transfer-students","sources":["https://business.wisc.edu/undergraduate/admissions/transfer-students","https://admissions.wisc.edu/apply-as-a-transfer","https://business.wisc.edu/undergraduate/admissions/pre-business-policies","https://guide.wisc.edu/explore-majors"]},
  "uw-madison-951baa16-marketing-genuine": {"requiredCourses":["Transfer condition — UW-Madison transfer admission is university-wide and holistic with no published minimum GPA; applicants need at least 24 transferable semester credits completed or in progress (AP/IB/CLEP do not count toward the 24). The official degree is the Business: Marketing BBA in the Wisconsin School of Business. Most transfer students are not admitted directly to the business school: only fall transfers from Universities of Wisconsin, Wisconsin Technical College, or Wisconsin Tribal College campuses may apply for direct transfer with a separate pre-business application, while other transfers must first enroll at UW-Madison, complete at least 12 in-residence credits, and then compete in the one-attempt pre-business application, which requires at least a 3.0 UW-Madison GPA and the three prerequisite areas of communications, calculus, and economics. Checked against official sources on 2026-12-31."],"recommendedCourses":["Communications / English composition","Calculus (MATH 211 or 221 equivalent)","Principles of microeconomics or macroeconomics"],"source":"https://business.wisc.edu/undergraduate/admissions/transfer-students","sources":["https://business.wisc.edu/undergraduate/admissions/transfer-students","https://admissions.wisc.edu/apply-as-a-transfer","https://business.wisc.edu/undergraduate/admissions/pre-business-policies","https://guide.wisc.edu/explore-majors"]},
  "uw-madison-951baa16-management-genuine": {"requiredCourses":["Transfer condition — UW-Madison transfer admission is university-wide and holistic with no published minimum GPA; applicants need at least 24 transferable semester credits completed or in progress (AP/IB/CLEP do not count toward the 24). The official degree is the Business: Management BBA in the Wisconsin School of Business. Most transfer students are not admitted directly to the business school: only fall transfers from Universities of Wisconsin, Wisconsin Technical College, or Wisconsin Tribal College campuses may apply for direct transfer with a separate pre-business application, while other transfers must first enroll at UW-Madison, complete at least 12 in-residence credits, and then compete in the one-attempt pre-business application, which requires at least a 3.0 UW-Madison GPA and the three prerequisite areas of communications, calculus, and economics. Checked against official sources on 2026-12-31."],"recommendedCourses":["Communications / English composition","Calculus (MATH 211 or 221 equivalent)","Principles of microeconomics or macroeconomics"],"source":"https://business.wisc.edu/undergraduate/admissions/transfer-students","sources":["https://business.wisc.edu/undergraduate/admissions/transfer-students","https://admissions.wisc.edu/apply-as-a-transfer","https://business.wisc.edu/undergraduate/admissions/pre-business-policies","https://guide.wisc.edu/explore-majors"]},
  "uw-madison-951baa16-economics-genuine": {"requiredCourses":["Transfer condition — UW-Madison transfer admission is university-wide and holistic with no published minimum GPA; applicants need at least 24 transferable semester credits completed or in progress (AP/IB/CLEP do not count toward the 24). Transfer admission does not by itself admit a student to the Economics program in Letters & Science. Before declaring, a student must complete at least one economics course at UW-Madison and hold at least a 2.0 GPA in economics and required mathematics courses taken at UW-Madison; at least two Core Electives in Economics and at least 15 of the 30 intermediate/advanced credits must also be completed at UW-Madison. Checked against official sources on 2026-12-31."],"recommendedCourses":["Principles of microeconomics","Principles of macroeconomics","Calculus I (MATH 221 equivalent)"],"source":"https://econ.wisc.edu/undergraduate/transfer-students/","sources":["https://econ.wisc.edu/undergraduate/transfer-students/","https://admissions.wisc.edu/apply-as-a-transfer"]},
  "uw-madison-951baa16-psychology-genuine": {"requiredCourses":["Transfer condition — UW-Madison transfer admission is university-wide and holistic with no published minimum GPA; applicants need at least 24 transferable semester credits completed or in progress (AP/IB/CLEP do not count toward the 24). Psychology is a Letters & Science major declared after admission. Declaration requires completing Introductory Psychology or its equivalent with a grade of C or better and submitting the online major declaration form; this is a post-admission declaration condition, not a transfer-admission prerequisite. Checked against official sources on 2026-12-31."],"recommendedCourses":["Introductory psychology (PSYCH 202 equivalent)","Introductory statistics"],"source":"https://psych.wisc.edu/undergraduate-program/major","sources":["https://psych.wisc.edu/undergraduate-program/major","https://admissions.wisc.edu/apply-as-a-transfer"]},
  "uw-madison-951baa16-political-science-genuine": {"requiredCourses":["Transfer condition — UW-Madison transfer admission is university-wide and holistic with no published minimum GPA; applicants need at least 24 transferable semester credits completed or in progress (AP/IB/CLEP do not count toward the 24). Political Science is a Letters & Science major declared after admission by submitting the department declaration form; advising is not required at the time of declaration and no prerequisite course or GPA condition for declaration is published. International relations is a subfield within Political Science, not a separate major. Checked against official sources on 2026-12-31."],"recommendedCourses":["Introduction to American politics","Introduction to international relations or comparative politics"],"source":"https://polisci.wisc.edu/declare-major/","sources":["https://polisci.wisc.edu/declare-major/","https://admissions.wisc.edu/apply-as-a-transfer"]},
  "uw-madison-951baa16-sociology-genuine": {"requiredCourses":["Transfer condition — UW-Madison transfer admission is university-wide and holistic with no published minimum GPA; applicants need at least 24 transferable semester credits completed or in progress (AP/IB/CLEP do not count toward the 24). Sociology is a Letters & Science major declared after admission. The official Guide states no application is required and lists courses required to get in, GPA requirements, and credits required all as none; students meet with the undergraduate advisor and review requirements before declaring. Checked against official sources on 2026-12-31."],"recommendedCourses":["Introductory sociology","Introductory statistics"],"source":"https://guide.wisc.edu/undergraduate/letters-science/sociology/sociology-bs/sociology-bs.pdf","sources":["https://guide.wisc.edu/undergraduate/letters-science/sociology/sociology-bs/sociology-bs.pdf","https://admissions.wisc.edu/apply-as-a-transfer"]},
  "uw-madison-951baa16-history-genuine": {"requiredCourses":["Transfer condition — UW-Madison transfer admission is university-wide and holistic with no published minimum GPA; applicants need at least 24 transferable semester credits completed or in progress (AP/IB/CLEP do not count toward the 24). History is a Letters & Science major declared after admission. The official Guide states no application is required and lists courses required to get in, GPA requirements, credits required, and other requirements all as none. Checked against official sources on 2026-12-31."],"recommendedCourses":["College-level history coursework"],"source":"https://guide.wisc.edu/undergraduate/letters-science/history/history-bs/","sources":["https://guide.wisc.edu/undergraduate/letters-science/history/history-bs/","https://admissions.wisc.edu/apply-as-a-transfer"]},
  "uw-madison-951baa16-english-genuine": {"requiredCourses":["Transfer condition — UW-Madison transfer admission is university-wide and holistic with no published minimum GPA; applicants need at least 24 transferable semester credits completed or in progress (AP/IB/CLEP do not count toward the 24). English is a Letters & Science major declared after admission by form, advisor appointment, or email to the department advising manager, with tracks in literature, creative writing, and language and linguistics; no prerequisite course or GPA condition for declaration is published. Checked against official sources on 2026-12-31."],"recommendedCourses":["College composition","Literature coursework"],"source":"https://english.wisc.edu/undergraduate/major/declaring/","sources":["https://english.wisc.edu/undergraduate/major/declaring/","https://admissions.wisc.edu/apply-as-a-transfer"]},
  "uw-madison-951baa16-biology-genuine": {"requiredCourses":["Transfer condition — UW-Madison transfer admission is university-wide and holistic with no published minimum GPA; applicants need at least 24 transferable semester credits completed or in progress (AP/IB/CLEP do not count toward the 24). Biology is offered by both the College of Agricultural and Life Sciences and the College of Letters & Science and is declared after admission. The official Guide lists courses required to get in and GPA requirements as none, with fewer than 86 credits required to declare through CALS. Checked against official sources on 2026-12-31."],"recommendedCourses":["Introductory biology with lab (BIOLOGY 151/152 equivalent)","General chemistry (CHEM 103/104 or 109 equivalent)","Calculus I (MATH 221 equivalent)"],"source":"http://guide.wisc.edu/undergraduate/agricultural-life-sciences/bacteriology/biology-bs/","sources":["http://guide.wisc.edu/undergraduate/agricultural-life-sciences/bacteriology/biology-bs/","https://admissions.wisc.edu/apply-as-a-transfer"]},
  "uw-madison-951baa16-biochemistry-genuine": {"requiredCourses":["Transfer condition — UW-Madison transfer admission is university-wide and holistic with no published minimum GPA; applicants need at least 24 transferable semester credits completed or in progress (AP/IB/CLEP do not count toward the 24). Biochemistry is now entered through the College of Agricultural and Life Sciences (CALS); the Letters & Science biochemistry major stopped accepting new students after Summer 2026. The official CALS Guide lists courses required to get in and GPA requirements as none, with fewer than 86 credits required to declare. Checked against official sources on 2026-12-31."],"recommendedCourses":["General chemistry (CHEM 103/104 or 109 equivalent)","Introductory biology with lab","Calculus I (MATH 221 equivalent)"],"source":"https://guide.wisc.edu/undergraduate/agricultural-life-sciences/biochemistry/biochemistry-bs/biochemistry-bs.pdf","sources":["https://guide.wisc.edu/undergraduate/agricultural-life-sciences/biochemistry/biochemistry-bs/biochemistry-bs.pdf","https://admissions.wisc.edu/apply-as-a-transfer"]},
  "uw-madison-951baa16-chemistry-genuine": {"requiredCourses":["Transfer condition — UW-Madison transfer admission is university-wide and holistic with no published minimum GPA; applicants need at least 24 transferable semester credits completed or in progress (AP/IB/CLEP do not count toward the 24). Chemistry is a Letters & Science major declared after admission. Students may declare after completing General Chemistry (CHEM 104, CHEM 109, or CHEM 116), and transfer students with transfer credit for one of these courses may declare in their first semester at UW-Madison; this is a declaration condition, not a transfer-admission prerequisite. Checked against official sources on 2026-12-31."],"recommendedCourses":["General chemistry sequence (CHEM 103/104, 109, or 115/116 equivalent)","Calculus I (MATH 221 equivalent)"],"source":"https://chem.wisc.edu/declaring-the-major/","sources":["https://chem.wisc.edu/declaring-the-major/","https://admissions.wisc.edu/apply-as-a-transfer"]},
  "uw-madison-951baa16-physics-genuine": {"requiredCourses":["Transfer condition — UW-Madison transfer admission is university-wide and holistic with no published minimum GPA; applicants need at least 24 transferable semester credits completed or in progress (AP/IB/CLEP do not count toward the 24). Physics is a Letters & Science major declared after admission with no application and no courses required to get in, but declaration requires at least a 2.500 GPA across all mathematics and physics courses, computed on all attempts up to and including the first passed attempt. Because the major is strongly sequential, arriving without calculus and calculus-based physics can extend time to degree. Checked against official sources on 2026-12-31."],"recommendedCourses":["Calculus I-III (MATH 221/222/234 equivalent)","Calculus-based physics with lab (PHYSICS 201/202 or 207/208 equivalent)"],"source":"https://guide.wisc.edu/undergraduate/letters-science/physics/physics-bs/physics-bs.pdf","sources":["https://guide.wisc.edu/undergraduate/letters-science/physics/physics-bs/physics-bs.pdf","https://admissions.wisc.edu/apply-as-a-transfer"]},
  "uw-madison-951baa16-mathematics-genuine": {"requiredCourses":["Transfer condition — UW-Madison transfer admission is university-wide and holistic with no published minimum GPA; applicants need at least 24 transferable semester credits completed or in progress (AP/IB/CLEP do not count toward the 24). Mathematics is a Letters & Science major declared after admission through an advisor meeting. Declaration follows the Guide entrance requirements, including a 2.500 calculus GPA standard; students who bring transfer credit for MATH 221, 222, and 234 must complete a linear algebra course at UW-Madison with a grade of BC or higher before declaring, and students who also transferred linear algebra must meet a mathematics advisor to determine the course needed to become eligible. Checked against official sources on 2026-12-31."],"recommendedCourses":["Calculus I-III (MATH 221/222/234 equivalent)","Linear algebra (MATH 320/340/341/345 equivalent)"],"source":"https://www.math.wisc.edu/undergraduate/programs/undergraduate-declare","sources":["https://www.math.wisc.edu/undergraduate/programs/undergraduate-declare","https://admissions.wisc.edu/apply-as-a-transfer"]},
  "uw-madison-951baa16-statistics-genuine": {"requiredCourses":["Transfer condition — UW-Madison transfer admission is university-wide and holistic with no published minimum GPA; applicants need at least 24 transferable semester credits completed or in progress (AP/IB/CLEP do not count toward the 24). Statistics is a Letters & Science major declared after admission by online form plus an advisor meeting. The department states it is not necessary to have completed statistics coursework before declaring, while strongly recommending the MATH 221-222-234 calculus sequence and an introductory statistics course. Checked against official sources on 2026-12-31."],"recommendedCourses":["Calculus I-III (MATH 221/222/234 equivalent)","Introductory statistics (STAT 240/301/324/371 equivalent)"],"source":"https://stat.wisc.edu/declaring-the-major/","sources":["https://stat.wisc.edu/declaring-the-major/","https://admissions.wisc.edu/apply-as-a-transfer"]},
  "uw-madison-951baa16-nursing-genuine": {"requiredCourses":["Transfer condition — UW-Madison transfer admission is university-wide and holistic with no published minimum GPA; applicants need at least 24 transferable semester credits completed or in progress (AP/IB/CLEP do not count toward the 24). Transfer students enter UW-Madison as Pre-Nursing and must separately apply to the competitive Traditional BSN program; university transfer admission alone does not admit a student to Nursing. The BSN requires one course in each of seven prerequisite areas (chemistry, microbiology, human anatomy, human physiology, psychology, sociology, and human growth and development), with at least four prerequisites completed with a grade of C or higher plus minimum 2.75 cumulative and prerequisite GPAs at the mid-January application point, and all seven prerequisites at C or higher with at least 54 degree credits by the end of the spring term before admission. Students who are or were enrolled in another institution's BSN program are not eligible. Checked against official sources on 2026-12-31."],"recommendedCourses":["Chemistry (CHEM 103, 108, or 109 equivalent)","Microbiology (MICROBIO 101 equivalent)","Human anatomy (ANAT&PHY 337 equivalent)","Human physiology (ANAT&PHY 235 or 335 equivalent)","Introductory psychology (PSYCH 202 equivalent)","Sociology or cultural anthropology","Human growth and development"],"source":"http://guide.wisc.edu/undergraduate/nursing/nursing/nursing-bsn/nursing-bsn.pdf","sources":["http://guide.wisc.edu/undergraduate/nursing/nursing/nursing-bsn/nursing-bsn.pdf","https://admissions.wisc.edu/apply-as-a-transfer","https://nursing.wisc.edu/how-to-apply/"]},
  "uw-madison-951baa16-philosophy-genuine": {"requiredCourses":["Transfer condition — UW-Madison transfer admission is university-wide and holistic with no published minimum GPA; applicants need at least 24 transferable semester credits completed or in progress (AP/IB/CLEP do not count toward the 24). Philosophy is a Letters & Science major declared after admission. The official Guide states no application is required and lists courses required to get in, GPA requirements, credits required, and other requirements all as none. Checked against official sources on 2026-12-31."],"recommendedCourses":["Introductory philosophy or logic"],"source":"https://guide.wisc.edu/undergraduate/letters-science/philosophy/philosophy-bs/philosophy-bs.pdf","sources":["https://guide.wisc.edu/undergraduate/letters-science/philosophy/philosophy-bs/philosophy-bs.pdf","https://admissions.wisc.edu/apply-as-a-transfer"]},
  "uw-madison-engineering-physics-1fc8618a": {"requiredCourses":["Transfer condition — UW-Madison transfer admission is university-wide and holistic with no published minimum GPA; applicants need at least 24 transferable semester credits completed or in progress (AP/IB/CLEP do not count toward the 24). The official degree is the Engineering Physics, BS in the College of Engineering, which reviews transfer applicants competitively by intended major; applicants name an engineering major as first choice and a major outside Engineering as the alternate. The college publishes preparation guidelines rather than a major-specific required-course list: strong applicants generally complete calculus, chemistry with lab, calculus-based physics with lab, calculus-based statistics, and computer programming, typically with at least a 3.0 cumulative GPA (most successful applicants fall between 3.2 and 4.0) and grades of B or higher across mathematics, science, and engineering courses. Because no official major-specific prerequisite list is published, treat the preparation areas as competitive expectations to confirm with the college, not as guaranteed admission requirements."],"recommendedCourses":["Calculus sequence (MATH 221/222/234 equivalent)","General chemistry with lab","Calculus-based physics with lab (PHYSICS 201/202 equivalent)","Calculus-based statistics (STAT 324 equivalent)","Computer programming","English composition (Communication Part A equivalent)","Introduction to engineering"],"source":"https://engineering.wisc.edu/admissions/undergraduate/transfer-from-off-campus","sources":["https://engineering.wisc.edu/admissions/undergraduate/transfer-from-off-campus","https://admissions.wisc.edu/apply-as-a-transfer"],"verified":false},
  "uw-madison-environmental-engineering-98c194d8": {"requiredCourses":["Transfer condition — UW-Madison transfer admission is university-wide and holistic with no published minimum GPA; applicants need at least 24 transferable semester credits completed or in progress (AP/IB/CLEP do not count toward the 24). The official degree is the Environmental Engineering, BS in the College of Engineering, which reviews transfer applicants competitively by intended major; applicants name an engineering major as first choice and a major outside Engineering as the alternate. The college publishes preparation guidelines rather than a major-specific required-course list: strong applicants generally complete calculus, chemistry with lab, calculus-based physics with lab, calculus-based statistics, and computer programming, typically with at least a 3.0 cumulative GPA (most successful applicants fall between 3.2 and 4.0) and grades of B or higher across mathematics, science, and engineering courses. Because no official major-specific prerequisite list is published, treat the preparation areas as competitive expectations to confirm with the college, not as guaranteed admission requirements."],"recommendedCourses":["Calculus sequence (MATH 221/222/234 equivalent)","General chemistry with lab","Calculus-based physics with lab (PHYSICS 201/202 equivalent)","Calculus-based statistics (STAT 324 equivalent)","Computer programming","English composition (Communication Part A equivalent)","Introduction to engineering"],"source":"https://engineering.wisc.edu/admissions/undergraduate/transfer-from-off-campus","sources":["https://engineering.wisc.edu/admissions/undergraduate/transfer-from-off-campus","https://admissions.wisc.edu/apply-as-a-transfer"],"verified":false},
  "uw-madison-geological-engineering-b569a81f": {"requiredCourses":["Transfer condition — UW-Madison transfer admission is university-wide and holistic with no published minimum GPA; applicants need at least 24 transferable semester credits completed or in progress (AP/IB/CLEP do not count toward the 24). The official degree is the Geological Engineering, BS in the College of Engineering, which reviews transfer applicants competitively by intended major; applicants name an engineering major as first choice and a major outside Engineering as the alternate. The college publishes preparation guidelines rather than a major-specific required-course list: strong applicants generally complete calculus, chemistry with lab, calculus-based physics with lab, calculus-based statistics, and computer programming, typically with at least a 3.0 cumulative GPA (most successful applicants fall between 3.2 and 4.0) and grades of B or higher across mathematics, science, and engineering courses. Because no official major-specific prerequisite list is published, treat the preparation areas as competitive expectations to confirm with the college, not as guaranteed admission requirements."],"recommendedCourses":["Calculus sequence (MATH 221/222/234 equivalent)","General chemistry with lab","Calculus-based physics with lab (PHYSICS 201/202 equivalent)","Calculus-based statistics (STAT 324 equivalent)","Computer programming","English composition (Communication Part A equivalent)","Introduction to engineering"],"source":"https://engineering.wisc.edu/admissions/undergraduate/transfer-from-off-campus","sources":["https://engineering.wisc.edu/admissions/undergraduate/transfer-from-off-campus","https://admissions.wisc.edu/apply-as-a-transfer"],"verified":false},
  "uw-madison-materials-science-and-engineering-6167917b": {"requiredCourses":["Transfer condition — UW-Madison transfer admission is university-wide and holistic with no published minimum GPA; applicants need at least 24 transferable semester credits completed or in progress (AP/IB/CLEP do not count toward the 24). The official degree is the Materials Science and Engineering, BS in the College of Engineering, which reviews transfer applicants competitively by intended major; applicants name an engineering major as first choice and a major outside Engineering as the alternate. The college publishes preparation guidelines rather than a major-specific required-course list: strong applicants generally complete calculus, chemistry with lab, calculus-based physics with lab, calculus-based statistics, and computer programming, typically with at least a 3.0 cumulative GPA (most successful applicants fall between 3.2 and 4.0) and grades of B or higher across mathematics, science, and engineering courses. Because no official major-specific prerequisite list is published, treat the preparation areas as competitive expectations to confirm with the college, not as guaranteed admission requirements."],"recommendedCourses":["Calculus sequence (MATH 221/222/234 equivalent)","General chemistry with lab","Calculus-based physics with lab (PHYSICS 201/202 equivalent)","Calculus-based statistics (STAT 324 equivalent)","Computer programming","English composition (Communication Part A equivalent)","Introduction to engineering"],"source":"https://engineering.wisc.edu/admissions/undergraduate/transfer-from-off-campus","sources":["https://engineering.wisc.edu/admissions/undergraduate/transfer-from-off-campus","https://admissions.wisc.edu/apply-as-a-transfer"],"verified":false},
  "uw-madison-nuclear-engineering-fe586913": {"requiredCourses":["Transfer condition — UW-Madison transfer admission is university-wide and holistic with no published minimum GPA; applicants need at least 24 transferable semester credits completed or in progress (AP/IB/CLEP do not count toward the 24). The official degree is the Nuclear Engineering, BS in the College of Engineering, which reviews transfer applicants competitively by intended major; applicants name an engineering major as first choice and a major outside Engineering as the alternate. The college publishes preparation guidelines rather than a major-specific required-course list: strong applicants generally complete calculus, chemistry with lab, calculus-based physics with lab, calculus-based statistics, and computer programming, typically with at least a 3.0 cumulative GPA (most successful applicants fall between 3.2 and 4.0) and grades of B or higher across mathematics, science, and engineering courses. Because no official major-specific prerequisite list is published, treat the preparation areas as competitive expectations to confirm with the college, not as guaranteed admission requirements."],"recommendedCourses":["Calculus sequence (MATH 221/222/234 equivalent)","General chemistry with lab","Calculus-based physics with lab (PHYSICS 201/202 equivalent)","Calculus-based statistics (STAT 324 equivalent)","Computer programming","English composition (Communication Part A equivalent)","Introduction to engineering"],"source":"https://engineering.wisc.edu/admissions/undergraduate/transfer-from-off-campus","sources":["https://engineering.wisc.edu/admissions/undergraduate/transfer-from-off-campus","https://admissions.wisc.edu/apply-as-a-transfer"],"verified":false},
  "uw-madison-engineering-mechanics-aerospace-engineering-optio-967de0ed": {"requiredCourses":["Transfer condition — UW-Madison transfer admission is university-wide and holistic with no published minimum GPA; applicants need at least 24 transferable semester credits completed or in progress (AP/IB/CLEP do not count toward the 24). Engineering Mechanics is still offered, but the College of Engineering states that admissions for the Engineering Mechanics major will close after summer 2027 and directs students to the new Aerospace Engineering, BS instead, so entry timing must be confirmed with the college before relying on this major. The college publishes preparation guidelines rather than a major-specific required-course list: strong applicants generally complete calculus, chemistry with lab, calculus-based physics with lab, calculus-based statistics, and computer programming, typically with at least a 3.0 cumulative GPA (most successful applicants fall between 3.2 and 4.0). Because no official major-specific prerequisite list is published, treat the preparation areas as competitive expectations to confirm with the college, not as guaranteed admission requirements."],"recommendedCourses":["Calculus sequence (MATH 221/222/234 equivalent)","General chemistry with lab","Calculus-based physics with lab (PHYSICS 201/202 equivalent)","Calculus-based statistics (STAT 324 equivalent)","Computer programming","English composition (Communication Part A equivalent)","Introduction to engineering"],"source":"https://engineering.wisc.edu/programs/degrees/engineering-mechanics-bs/","sources":["https://engineering.wisc.edu/programs/degrees/engineering-mechanics-bs/","https://admissions.wisc.edu/apply-as-a-transfer","https://engineering.wisc.edu/admissions/undergraduate/transfer-from-off-campus"],"verified":false},
  // Ohio State majors verified 2027-01-01 (undergrad.osu.edu transfer
  // enrollment criteria, College of Engineering, Fisher, Nursing,
  // Public Health, Communication pages): Arts and Sciences majors
  // directly enroll unless listed as pre-major/selective; Engineering
  // gate is 30 hours + calculus + 3.0 GPA; International Relations
  // (International Studies) carries verified:false.
  "ohio-state-university-mechanical-engineering-95414f06": {"requiredCourses":["Transfer condition — Mechanical Engineering is in the College of Engineering. Transfer students with at least 30 transferable semester hours including credit for at least one calculus course (MATH 1151 or equivalent) and a GPA of 3.0 or higher enroll in Engineering; the College of Engineering states all incoming transfer students are enrolled in the pre-major program regardless of prior academic experience, while the Undergraduate Admissions enrollment page states students meeting these criteria enroll directly into their major except Aerospace, Biomedical, and Mechanical Engineering, which enroll as pre-majors. Transfer students with fewer than 30 semester hours are considered using first-year criteria, and students with more than 30 hours who do not meet the 3.0 GPA or calculus requirement are enrolled in Science, Technology and the Environment Exploration instead. Enrollment is competitive, meeting these criteria does not guarantee admission to the major, and most Engineering transfer students should anticipate three to four years of coursework at Ohio State because the curriculum is highly sequential. This is one of the capacity-limited pre-major programs (Aerospace Engineering, Biomedical Engineering, Computer Science and Engineering/Computer and Information Science, and Mechanical Engineering) that must be selected on the transfer application; Ohio State states students cannot switch into these pre-majors after starting at Ohio State, and only students in the pre-major may apply to the respective major. Checked against official sources on 2027-01-01.","Calculus I (MATH 1151 equivalent)"],"recommendedCourses":[],"source":"https://engineering.osu.edu/undergraduate/future-students/admissions/transfer-students","sources":["https://engineering.osu.edu/undergraduate/future-students/admissions/transfer-students","https://undergrad.osu.edu/apply/transfer/admission-criteria/enrollment-criteria","https://cse.osu.edu/undergraduate/admission-major"]},
  "ohio-state-university-civil-engineering-f4c84737": {"requiredCourses":["Transfer condition — Civil Engineering is in the College of Engineering. Transfer students with at least 30 transferable semester hours including credit for at least one calculus course (MATH 1151 or equivalent) and a GPA of 3.0 or higher enroll in Engineering; the College of Engineering states all incoming transfer students are enrolled in the pre-major program regardless of prior academic experience, while the Undergraduate Admissions enrollment page states students meeting these criteria enroll directly into their major except Aerospace, Biomedical, and Mechanical Engineering, which enroll as pre-majors. Transfer students with fewer than 30 semester hours are considered using first-year criteria, and students with more than 30 hours who do not meet the 3.0 GPA or calculus requirement are enrolled in Science, Technology and the Environment Exploration instead. Enrollment is competitive, meeting these criteria does not guarantee admission to the major, and most Engineering transfer students should anticipate three to four years of coursework at Ohio State because the curriculum is highly sequential. Checked against official sources on 2027-01-01.","Calculus I (MATH 1151 equivalent)"],"recommendedCourses":[],"source":"https://engineering.osu.edu/undergraduate/future-students/admissions/transfer-students","sources":["https://engineering.osu.edu/undergraduate/future-students/admissions/transfer-students","https://undergrad.osu.edu/apply/transfer/admission-criteria/enrollment-criteria","https://cse.osu.edu/undergraduate/admission-major"]},
  "ohio-state-university-chemical-engineering-fb5c44f8": {"requiredCourses":["Transfer condition — Chemical Engineering is in the College of Engineering. Transfer students with at least 30 transferable semester hours including credit for at least one calculus course (MATH 1151 or equivalent) and a GPA of 3.0 or higher enroll in Engineering; the College of Engineering states all incoming transfer students are enrolled in the pre-major program regardless of prior academic experience, while the Undergraduate Admissions enrollment page states students meeting these criteria enroll directly into their major except Aerospace, Biomedical, and Mechanical Engineering, which enroll as pre-majors. Transfer students with fewer than 30 semester hours are considered using first-year criteria, and students with more than 30 hours who do not meet the 3.0 GPA or calculus requirement are enrolled in Science, Technology and the Environment Exploration instead. Enrollment is competitive, meeting these criteria does not guarantee admission to the major, and most Engineering transfer students should anticipate three to four years of coursework at Ohio State because the curriculum is highly sequential. Checked against official sources on 2027-01-01.","Calculus I (MATH 1151 equivalent)"],"recommendedCourses":[],"source":"https://engineering.osu.edu/undergraduate/future-students/admissions/transfer-students","sources":["https://engineering.osu.edu/undergraduate/future-students/admissions/transfer-students","https://undergrad.osu.edu/apply/transfer/admission-criteria/enrollment-criteria","https://cse.osu.edu/undergraduate/admission-major"]},
  "ohio-state-university-biomedical-engineering-b9fe0551": {"requiredCourses":["Transfer condition — Biomedical Engineering is in the College of Engineering. Transfer students with at least 30 transferable semester hours including credit for at least one calculus course (MATH 1151 or equivalent) and a GPA of 3.0 or higher enroll in Engineering; the College of Engineering states all incoming transfer students are enrolled in the pre-major program regardless of prior academic experience, while the Undergraduate Admissions enrollment page states students meeting these criteria enroll directly into their major except Aerospace, Biomedical, and Mechanical Engineering, which enroll as pre-majors. Transfer students with fewer than 30 semester hours are considered using first-year criteria, and students with more than 30 hours who do not meet the 3.0 GPA or calculus requirement are enrolled in Science, Technology and the Environment Exploration instead. Enrollment is competitive, meeting these criteria does not guarantee admission to the major, and most Engineering transfer students should anticipate three to four years of coursework at Ohio State because the curriculum is highly sequential. This is one of the capacity-limited pre-major programs (Aerospace Engineering, Biomedical Engineering, Computer Science and Engineering/Computer and Information Science, and Mechanical Engineering) that must be selected on the transfer application; Ohio State states students cannot switch into these pre-majors after starting at Ohio State, and only students in the pre-major may apply to the respective major. Checked against official sources on 2027-01-01.","Calculus I (MATH 1151 equivalent)"],"recommendedCourses":[],"source":"https://engineering.osu.edu/undergraduate/future-students/admissions/transfer-students","sources":["https://engineering.osu.edu/undergraduate/future-students/admissions/transfer-students","https://undergrad.osu.edu/apply/transfer/admission-criteria/enrollment-criteria","https://cse.osu.edu/undergraduate/admission-major"]},
  "ohio-state-university-aerospace-engineering-9d19393f": {"requiredCourses":["Transfer condition — Aerospace Engineering is in the College of Engineering. Transfer students with at least 30 transferable semester hours including credit for at least one calculus course (MATH 1151 or equivalent) and a GPA of 3.0 or higher enroll in Engineering; the College of Engineering states all incoming transfer students are enrolled in the pre-major program regardless of prior academic experience, while the Undergraduate Admissions enrollment page states students meeting these criteria enroll directly into their major except Aerospace, Biomedical, and Mechanical Engineering, which enroll as pre-majors. Transfer students with fewer than 30 semester hours are considered using first-year criteria, and students with more than 30 hours who do not meet the 3.0 GPA or calculus requirement are enrolled in Science, Technology and the Environment Exploration instead. Enrollment is competitive, meeting these criteria does not guarantee admission to the major, and most Engineering transfer students should anticipate three to four years of coursework at Ohio State because the curriculum is highly sequential. This is one of the capacity-limited pre-major programs (Aerospace Engineering, Biomedical Engineering, Computer Science and Engineering/Computer and Information Science, and Mechanical Engineering) that must be selected on the transfer application; Ohio State states students cannot switch into these pre-majors after starting at Ohio State, and only students in the pre-major may apply to the respective major. Checked against official sources on 2027-01-01.","Calculus I (MATH 1151 equivalent)"],"recommendedCourses":[],"source":"https://engineering.osu.edu/undergraduate/future-students/admissions/transfer-students","sources":["https://engineering.osu.edu/undergraduate/future-students/admissions/transfer-students","https://undergrad.osu.edu/apply/transfer/admission-criteria/enrollment-criteria","https://cse.osu.edu/undergraduate/admission-major"]},
  "ohio-state-university-computer-science-engineering-eng-c6860a1e": {"requiredCourses":["Transfer condition — Computer Science and Engineering (College of Engineering) is in the College of Engineering. Transfer students with at least 30 transferable semester hours including credit for at least one calculus course (MATH 1151 or equivalent) and a GPA of 3.0 or higher enroll in Engineering; the College of Engineering states all incoming transfer students are enrolled in the pre-major program regardless of prior academic experience, while the Undergraduate Admissions enrollment page states students meeting these criteria enroll directly into their major except Aerospace, Biomedical, and Mechanical Engineering, which enroll as pre-majors. Transfer students with fewer than 30 semester hours are considered using first-year criteria, and students with more than 30 hours who do not meet the 3.0 GPA or calculus requirement are enrolled in Science, Technology and the Environment Exploration instead. Enrollment is competitive, meeting these criteria does not guarantee admission to the major, and most Engineering transfer students should anticipate three to four years of coursework at Ohio State because the curriculum is highly sequential. This is one of the capacity-limited pre-major programs (Aerospace Engineering, Biomedical Engineering, Computer Science and Engineering/Computer and Information Science, and Mechanical Engineering) that must be selected on the transfer application; Ohio State states students cannot switch into these pre-majors after starting at Ohio State, and only students in the pre-major may apply to the respective major. Checked against official sources on 2027-01-01.","Calculus I (MATH 1151 equivalent)"],"recommendedCourses":[],"source":"https://cse.osu.edu/undergraduate/admission-major","sources":["https://cse.osu.edu/undergraduate/admission-major","https://engineering.osu.edu/undergraduate/future-students/admissions/transfer-students","https://undergrad.osu.edu/apply/transfer/admission-criteria/enrollment-criteria"]},
  "ohio-state-university-electrical-computer-engineering-46f4fd41": {"requiredCourses":["Transfer condition — Electrical and Computer Engineering is in the College of Engineering. Transfer students with at least 30 transferable semester hours including credit for at least one calculus course (MATH 1151 or equivalent) and a GPA of 3.0 or higher enroll in Engineering; the College of Engineering states all incoming transfer students are enrolled in the pre-major program regardless of prior academic experience, while the Undergraduate Admissions enrollment page states students meeting these criteria enroll directly into their major except Aerospace, Biomedical, and Mechanical Engineering, which enroll as pre-majors. Transfer students with fewer than 30 semester hours are considered using first-year criteria, and students with more than 30 hours who do not meet the 3.0 GPA or calculus requirement are enrolled in Science, Technology and the Environment Exploration instead. Enrollment is competitive, meeting these criteria does not guarantee admission to the major, and most Engineering transfer students should anticipate three to four years of coursework at Ohio State because the curriculum is highly sequential. Students choose a Computer Engineering or Electrical Engineering program of study within this single major, so there are no separate Computer Engineering or Electrical Engineering majors. Checked against official sources on 2027-01-01.","Calculus I (MATH 1151 equivalent)"],"recommendedCourses":[],"source":"https://engineering.osu.edu/undergraduate/future-students/admissions/transfer-students","sources":["https://engineering.osu.edu/undergraduate/future-students/admissions/transfer-students","https://undergrad.osu.edu/apply/transfer/admission-criteria/enrollment-criteria","https://cse.osu.edu/undergraduate/admission-major"]},
  "ohio-state-university-environmental-engineering-a5f2d8f6": {"requiredCourses":["Transfer condition — Environmental Engineering is in the College of Engineering. Transfer students with at least 30 transferable semester hours including credit for at least one calculus course (MATH 1151 or equivalent) and a GPA of 3.0 or higher enroll in Engineering; the College of Engineering states all incoming transfer students are enrolled in the pre-major program regardless of prior academic experience, while the Undergraduate Admissions enrollment page states students meeting these criteria enroll directly into their major except Aerospace, Biomedical, and Mechanical Engineering, which enroll as pre-majors. Transfer students with fewer than 30 semester hours are considered using first-year criteria, and students with more than 30 hours who do not meet the 3.0 GPA or calculus requirement are enrolled in Science, Technology and the Environment Exploration instead. Enrollment is competitive, meeting these criteria does not guarantee admission to the major, and most Engineering transfer students should anticipate three to four years of coursework at Ohio State because the curriculum is highly sequential. Checked against official sources on 2027-01-01.","Calculus I (MATH 1151 equivalent)"],"recommendedCourses":[],"source":"https://engineering.osu.edu/undergraduate/future-students/admissions/transfer-students","sources":["https://engineering.osu.edu/undergraduate/future-students/admissions/transfer-students","https://undergrad.osu.edu/apply/transfer/admission-criteria/enrollment-criteria","https://cse.osu.edu/undergraduate/admission-major"]},
  "ohio-state-university-food-ag-biological-engineering-c68cf613": {"requiredCourses":["Transfer condition — Food, Agricultural and Biological Engineering is in the College of Engineering. Transfer students with at least 30 transferable semester hours including credit for at least one calculus course (MATH 1151 or equivalent) and a GPA of 3.0 or higher enroll in Engineering; the College of Engineering states all incoming transfer students are enrolled in the pre-major program regardless of prior academic experience, while the Undergraduate Admissions enrollment page states students meeting these criteria enroll directly into their major except Aerospace, Biomedical, and Mechanical Engineering, which enroll as pre-majors. Transfer students with fewer than 30 semester hours are considered using first-year criteria, and students with more than 30 hours who do not meet the 3.0 GPA or calculus requirement are enrolled in Science, Technology and the Environment Exploration instead. Enrollment is competitive, meeting these criteria does not guarantee admission to the major, and most Engineering transfer students should anticipate three to four years of coursework at Ohio State because the curriculum is highly sequential. Checked against official sources on 2027-01-01.","Calculus I (MATH 1151 equivalent)"],"recommendedCourses":[],"source":"https://engineering.osu.edu/undergraduate/future-students/admissions/transfer-students","sources":["https://engineering.osu.edu/undergraduate/future-students/admissions/transfer-students","https://undergrad.osu.edu/apply/transfer/admission-criteria/enrollment-criteria","https://cse.osu.edu/undergraduate/admission-major"]},
  "ohio-state-university-industrial-systems-engineering-bde44100": {"requiredCourses":["Transfer condition — Industrial and Systems Engineering is in the College of Engineering. Transfer students with at least 30 transferable semester hours including credit for at least one calculus course (MATH 1151 or equivalent) and a GPA of 3.0 or higher enroll in Engineering; the College of Engineering states all incoming transfer students are enrolled in the pre-major program regardless of prior academic experience, while the Undergraduate Admissions enrollment page states students meeting these criteria enroll directly into their major except Aerospace, Biomedical, and Mechanical Engineering, which enroll as pre-majors. Transfer students with fewer than 30 semester hours are considered using first-year criteria, and students with more than 30 hours who do not meet the 3.0 GPA or calculus requirement are enrolled in Science, Technology and the Environment Exploration instead. Enrollment is competitive, meeting these criteria does not guarantee admission to the major, and most Engineering transfer students should anticipate three to four years of coursework at Ohio State because the curriculum is highly sequential. Checked against official sources on 2027-01-01.","Calculus I (MATH 1151 equivalent)"],"recommendedCourses":[],"source":"https://engineering.osu.edu/undergraduate/future-students/admissions/transfer-students","sources":["https://engineering.osu.edu/undergraduate/future-students/admissions/transfer-students","https://undergrad.osu.edu/apply/transfer/admission-criteria/enrollment-criteria","https://cse.osu.edu/undergraduate/admission-major"]},
  "ohio-state-university-materials-science-engineering-54994f80": {"requiredCourses":["Transfer condition — Materials Science and Engineering is in the College of Engineering. Transfer students with at least 30 transferable semester hours including credit for at least one calculus course (MATH 1151 or equivalent) and a GPA of 3.0 or higher enroll in Engineering; the College of Engineering states all incoming transfer students are enrolled in the pre-major program regardless of prior academic experience, while the Undergraduate Admissions enrollment page states students meeting these criteria enroll directly into their major except Aerospace, Biomedical, and Mechanical Engineering, which enroll as pre-majors. Transfer students with fewer than 30 semester hours are considered using first-year criteria, and students with more than 30 hours who do not meet the 3.0 GPA or calculus requirement are enrolled in Science, Technology and the Environment Exploration instead. Enrollment is competitive, meeting these criteria does not guarantee admission to the major, and most Engineering transfer students should anticipate three to four years of coursework at Ohio State because the curriculum is highly sequential. Checked against official sources on 2027-01-01.","Calculus I (MATH 1151 equivalent)"],"recommendedCourses":[],"source":"https://engineering.osu.edu/undergraduate/future-students/admissions/transfer-students","sources":["https://engineering.osu.edu/undergraduate/future-students/admissions/transfer-students","https://undergrad.osu.edu/apply/transfer/admission-criteria/enrollment-criteria","https://cse.osu.edu/undergraduate/admission-major"]},
  "ohio-state-university-welding-engineering-b5048b7b": {"requiredCourses":["Transfer condition — Welding Engineering is in the College of Engineering. Transfer students with at least 30 transferable semester hours including credit for at least one calculus course (MATH 1151 or equivalent) and a GPA of 3.0 or higher enroll in Engineering; the College of Engineering states all incoming transfer students are enrolled in the pre-major program regardless of prior academic experience, while the Undergraduate Admissions enrollment page states students meeting these criteria enroll directly into their major except Aerospace, Biomedical, and Mechanical Engineering, which enroll as pre-majors. Transfer students with fewer than 30 semester hours are considered using first-year criteria, and students with more than 30 hours who do not meet the 3.0 GPA or calculus requirement are enrolled in Science, Technology and the Environment Exploration instead. Enrollment is competitive, meeting these criteria does not guarantee admission to the major, and most Engineering transfer students should anticipate three to four years of coursework at Ohio State because the curriculum is highly sequential. Checked against official sources on 2027-01-01.","Calculus I (MATH 1151 equivalent)"],"recommendedCourses":[],"source":"https://engineering.osu.edu/undergraduate/future-students/admissions/transfer-students","sources":["https://engineering.osu.edu/undergraduate/future-students/admissions/transfer-students","https://undergrad.osu.edu/apply/transfer/admission-criteria/enrollment-criteria","https://cse.osu.edu/undergraduate/admission-major"]},
  "ohio-state-university-engineering-physics-1c6e0aab": {"requiredCourses":["Transfer condition — Engineering Physics is in the College of Engineering. Transfer students with at least 30 transferable semester hours including credit for at least one calculus course (MATH 1151 or equivalent) and a GPA of 3.0 or higher enroll in Engineering; the College of Engineering states all incoming transfer students are enrolled in the pre-major program regardless of prior academic experience, while the Undergraduate Admissions enrollment page states students meeting these criteria enroll directly into their major except Aerospace, Biomedical, and Mechanical Engineering, which enroll as pre-majors. Transfer students with fewer than 30 semester hours are considered using first-year criteria, and students with more than 30 hours who do not meet the 3.0 GPA or calculus requirement are enrolled in Science, Technology and the Environment Exploration instead. Enrollment is competitive, meeting these criteria does not guarantee admission to the major, and most Engineering transfer students should anticipate three to four years of coursework at Ohio State because the curriculum is highly sequential. Checked against official sources on 2027-01-01.","Calculus I (MATH 1151 equivalent)"],"recommendedCourses":[],"source":"https://engineering.osu.edu/undergraduate/future-students/admissions/transfer-students","sources":["https://engineering.osu.edu/undergraduate/future-students/admissions/transfer-students","https://undergrad.osu.edu/apply/transfer/admission-criteria/enrollment-criteria","https://cse.osu.edu/undergraduate/admission-major"]},
  "ohio-state-university-aviation-engineering-9d291e80": {"requiredCourses":["Transfer condition — Aviation (B.S. in Aviation, College of Engineering; Ohio State's official major name is Aviation, not Aviation Engineering) is in the College of Engineering. Transfer students with at least 30 transferable semester hours including credit for at least one calculus course (MATH 1151 or equivalent) and a GPA of 3.0 or higher enroll in Engineering; the College of Engineering states all incoming transfer students are enrolled in the pre-major program regardless of prior academic experience, while the Undergraduate Admissions enrollment page states students meeting these criteria enroll directly into their major except Aerospace, Biomedical, and Mechanical Engineering, which enroll as pre-majors. Transfer students with fewer than 30 semester hours are considered using first-year criteria, and students with more than 30 hours who do not meet the 3.0 GPA or calculus requirement are enrolled in Science, Technology and the Environment Exploration instead. Enrollment is competitive, meeting these criteria does not guarantee admission to the major, and most Engineering transfer students should anticipate three to four years of coursework at Ohio State because the curriculum is highly sequential. The B.S. in Aviation is a professional aviation degree, not an ABET-accredited engineering degree, and flight training through the Professional Pilot Certification specialization has limited space and is requested separately from enrolling in the major. Checked against official sources on 2027-01-01.","Calculus I (MATH 1151 equivalent)"],"recommendedCourses":[],"source":"https://engineering.osu.edu/undergraduate/future-students/admissions/transfer-students","sources":["https://engineering.osu.edu/undergraduate/future-students/admissions/transfer-students","https://undergrad.osu.edu/apply/transfer/admission-criteria/enrollment-criteria","https://cse.osu.edu/undergraduate/admission-major","https://aviation.osu.edu/majors"]},
  "ohio-state-university-computer-information-science-a-s-5d5f20d6": {"requiredCourses":["Transfer condition — Computer and Information Science (B.A. or B.S., College of Arts and Sciences) is a selective pre-major program, distinct from Computer Science and Engineering in the College of Engineering. Transfer students must have at least 30 credits of post-high-school college credit, a 3.0 transfer GPA, and transfer credit for MATH 1151 (Calculus I) or higher to enroll as pre-majors; students with fewer than 30 hours are considered using first-year criteria, and students with more than 30 hours who do not meet the 3.0 GPA or calculus requirement are enrolled in Science, Technology and the Environment Exploration instead. Students are not directly admitted to major status and apply to enter the major after completing specific prerequisite coursework at Ohio State. This program must be selected on the transfer application; Ohio State states students cannot switch into the Computer and Information Science pre-major after starting at Ohio State. Checked against official sources on 2027-01-01.","Calculus I (MATH 1151 equivalent)"],"recommendedCourses":[],"source":"https://cse.osu.edu/undergraduate/admission-major","sources":["https://cse.osu.edu/undergraduate/admission-major","https://engineering.osu.edu/undergraduate/future-students/admissions/transfer-students","https://undergrad.osu.edu/apply/transfer/admission-criteria/enrollment-criteria"]},
  "ohio-state-university-58aaadd5-business-administration-genuine": {"requiredCourses":["Transfer condition — Business Administration (B.S.B.A., Fisher College of Business) is the single undergraduate business major; Accounting, Finance, Marketing, and similar fields are specializations within the B.S.B.A., not separate majors, and there is no general Management specialization on the Columbus campus (Business Management is offered only at regional campuses). After admission to Ohio State, transfer students are reviewed for direct admission to Fisher and their specialization: direct admission requires transfer credit officially evaluated and posted for MATH 1131 or 1151 and for ENGLISH 1110, each with a grade of C or better, completion of 26 semester hours of collegiate coursework earned after high school graduation, and a minimum cumulative GPA of 3.10 across all colleges attended after high school. International transfer students must additionally have fewer than 60 semester hours, and Fisher states ideal candidates transfer before earning 60 semester hours because of curriculum sequencing. A maximum of 3 semester hours of transfer credit may be accepted toward a specialization, and transfer credit for core or specialization coursework is considered only from AACSB-accredited institutions or Fisher exchange partners. Checked against official sources on 2027-01-01.","Calculus for Business or Calculus I (MATH 1131 or MATH 1151 equivalent)","First-Year English Composition (ENGLISH 1110 equivalent)"],"recommendedCourses":[],"source":"https://fisher.osu.edu/undergraduate/admissions/future-students","sources":["https://fisher.osu.edu/undergraduate/admissions/future-students","https://fisher.osu.edu/undergraduate/academics/specializations"]},
  "ohio-state-university-58aaadd5-economics-genuine": {"requiredCourses":["Transfer condition — Economics (B.A. or B.S., College of Arts and Sciences; Fisher also offers an Economics specialization within the B.S.B.A., which is a separate route) is not among the Arts and Sciences programs Ohio State lists as pre-major or selective for transfer students (in the natural, mathematical, social and behavioral sciences, actuarial science, computer and information science, data analytics, communication, international studies, journalism, and neuroscience enroll as pre-majors; some arts programs also enroll as pre-majors); Ohio State states transfer students directly enroll in the College of Arts and Sciences unless noted, so no major-specific prerequisite course list or minimum GPA for transfer enrollment in this major is published beyond university transfer admission, under which Columbus campus applicants with 30 or more earned semester hours and a cumulative GPA of 2.5 or better are typically competitive. Direct enrollment does not guarantee admission to Ohio State itself. Because this is a sequential subject, students entering with junior standing should expect prerequisite sequences within the major to affect time to degree even though no transfer course list is published. Checked against official sources on 2027-01-01."],"recommendedCourses":[],"source":"https://undergrad.osu.edu/apply/transfer/admission-criteria/enrollment-criteria","sources":["https://undergrad.osu.edu/apply/transfer/admission-criteria/enrollment-criteria","https://undergrad.osu.edu/apply/transfer/admission-criteria","https://artsandsciences.osu.edu/academics/programs/majors"]},
  "ohio-state-university-58aaadd5-psychology-genuine": {"requiredCourses":["Transfer condition — Psychology (B.A. or B.S., College of Arts and Sciences) is not among the Arts and Sciences programs Ohio State lists as pre-major or selective for transfer students (in the natural, mathematical, social and behavioral sciences, actuarial science, computer and information science, data analytics, communication, international studies, journalism, and neuroscience enroll as pre-majors; some arts programs also enroll as pre-majors); Ohio State states transfer students directly enroll in the College of Arts and Sciences unless noted, so no major-specific prerequisite course list or minimum GPA for transfer enrollment in this major is published beyond university transfer admission, under which Columbus campus applicants with 30 or more earned semester hours and a cumulative GPA of 2.5 or better are typically competitive. Direct enrollment does not guarantee admission to Ohio State itself. Checked against official sources on 2027-01-01."],"recommendedCourses":[],"source":"https://undergrad.osu.edu/apply/transfer/admission-criteria/enrollment-criteria","sources":["https://undergrad.osu.edu/apply/transfer/admission-criteria/enrollment-criteria","https://undergrad.osu.edu/apply/transfer/admission-criteria","https://artsandsciences.osu.edu/academics/programs/majors"]},
  "ohio-state-university-58aaadd5-political-science-genuine": {"requiredCourses":["Transfer condition — Political Science (B.A. or B.S., College of Arts and Sciences) is not among the Arts and Sciences programs Ohio State lists as pre-major or selective for transfer students (in the natural, mathematical, social and behavioral sciences, actuarial science, computer and information science, data analytics, communication, international studies, journalism, and neuroscience enroll as pre-majors; some arts programs also enroll as pre-majors); Ohio State states transfer students directly enroll in the College of Arts and Sciences unless noted, so no major-specific prerequisite course list or minimum GPA for transfer enrollment in this major is published beyond university transfer admission, under which Columbus campus applicants with 30 or more earned semester hours and a cumulative GPA of 2.5 or better are typically competitive. Direct enrollment does not guarantee admission to Ohio State itself. Checked against official sources on 2027-01-01."],"recommendedCourses":[],"source":"https://undergrad.osu.edu/apply/transfer/admission-criteria/enrollment-criteria","sources":["https://undergrad.osu.edu/apply/transfer/admission-criteria/enrollment-criteria","https://undergrad.osu.edu/apply/transfer/admission-criteria","https://artsandsciences.osu.edu/academics/programs/majors"]},
  "ohio-state-university-58aaadd5-sociology-genuine": {"requiredCourses":["Transfer condition — Sociology (B.A. or B.S., College of Arts and Sciences) is not among the Arts and Sciences programs Ohio State lists as pre-major or selective for transfer students (in the natural, mathematical, social and behavioral sciences, actuarial science, computer and information science, data analytics, communication, international studies, journalism, and neuroscience enroll as pre-majors; some arts programs also enroll as pre-majors); Ohio State states transfer students directly enroll in the College of Arts and Sciences unless noted, so no major-specific prerequisite course list or minimum GPA for transfer enrollment in this major is published beyond university transfer admission, under which Columbus campus applicants with 30 or more earned semester hours and a cumulative GPA of 2.5 or better are typically competitive. Direct enrollment does not guarantee admission to Ohio State itself. Checked against official sources on 2027-01-01."],"recommendedCourses":[],"source":"https://undergrad.osu.edu/apply/transfer/admission-criteria/enrollment-criteria","sources":["https://undergrad.osu.edu/apply/transfer/admission-criteria/enrollment-criteria","https://undergrad.osu.edu/apply/transfer/admission-criteria","https://artsandsciences.osu.edu/academics/programs/majors"]},
  "ohio-state-university-58aaadd5-history-genuine": {"requiredCourses":["Transfer condition — History (B.A., College of Arts and Sciences) is not among the Arts and Sciences programs Ohio State lists as pre-major or selective for transfer students (in the natural, mathematical, social and behavioral sciences, actuarial science, computer and information science, data analytics, communication, international studies, journalism, and neuroscience enroll as pre-majors; some arts programs also enroll as pre-majors); Ohio State states transfer students directly enroll in the College of Arts and Sciences unless noted, so no major-specific prerequisite course list or minimum GPA for transfer enrollment in this major is published beyond university transfer admission, under which Columbus campus applicants with 30 or more earned semester hours and a cumulative GPA of 2.5 or better are typically competitive. Direct enrollment does not guarantee admission to Ohio State itself. Checked against official sources on 2027-01-01."],"recommendedCourses":[],"source":"https://undergrad.osu.edu/apply/transfer/admission-criteria/enrollment-criteria","sources":["https://undergrad.osu.edu/apply/transfer/admission-criteria/enrollment-criteria","https://undergrad.osu.edu/apply/transfer/admission-criteria","https://artsandsciences.osu.edu/academics/programs/majors"]},
  "ohio-state-university-58aaadd5-english-genuine": {"requiredCourses":["Transfer condition — English (B.A., College of Arts and Sciences) is not among the Arts and Sciences programs Ohio State lists as pre-major or selective for transfer students (in the natural, mathematical, social and behavioral sciences, actuarial science, computer and information science, data analytics, communication, international studies, journalism, and neuroscience enroll as pre-majors; some arts programs also enroll as pre-majors); Ohio State states transfer students directly enroll in the College of Arts and Sciences unless noted, so no major-specific prerequisite course list or minimum GPA for transfer enrollment in this major is published beyond university transfer admission, under which Columbus campus applicants with 30 or more earned semester hours and a cumulative GPA of 2.5 or better are typically competitive. Direct enrollment does not guarantee admission to Ohio State itself. Checked against official sources on 2027-01-01."],"recommendedCourses":[],"source":"https://undergrad.osu.edu/apply/transfer/admission-criteria/enrollment-criteria","sources":["https://undergrad.osu.edu/apply/transfer/admission-criteria/enrollment-criteria","https://undergrad.osu.edu/apply/transfer/admission-criteria","https://artsandsciences.osu.edu/academics/programs/majors"]},
  "ohio-state-university-58aaadd5-biology-genuine": {"requiredCourses":["Transfer condition — Biology (B.A. or B.S., College of Arts and Sciences) is not among the Arts and Sciences programs Ohio State lists as pre-major or selective for transfer students (in the natural, mathematical, social and behavioral sciences, actuarial science, computer and information science, data analytics, communication, international studies, journalism, and neuroscience enroll as pre-majors; some arts programs also enroll as pre-majors); Ohio State states transfer students directly enroll in the College of Arts and Sciences unless noted, so no major-specific prerequisite course list or minimum GPA for transfer enrollment in this major is published beyond university transfer admission, under which Columbus campus applicants with 30 or more earned semester hours and a cumulative GPA of 2.5 or better are typically competitive. Direct enrollment does not guarantee admission to Ohio State itself. Because this is a sequential subject, students entering with junior standing should expect prerequisite sequences within the major to affect time to degree even though no transfer course list is published. Checked against official sources on 2027-01-01."],"recommendedCourses":[],"source":"https://undergrad.osu.edu/apply/transfer/admission-criteria/enrollment-criteria","sources":["https://undergrad.osu.edu/apply/transfer/admission-criteria/enrollment-criteria","https://undergrad.osu.edu/apply/transfer/admission-criteria","https://artsandsciences.osu.edu/academics/programs/majors"]},
  "ohio-state-university-58aaadd5-biochemistry-genuine": {"requiredCourses":["Transfer condition — Biochemistry (B.A. or B.S., College of Arts and Sciences) is not among the Arts and Sciences programs Ohio State lists as pre-major or selective for transfer students (in the natural, mathematical, social and behavioral sciences, actuarial science, computer and information science, data analytics, communication, international studies, journalism, and neuroscience enroll as pre-majors; some arts programs also enroll as pre-majors); Ohio State states transfer students directly enroll in the College of Arts and Sciences unless noted, so no major-specific prerequisite course list or minimum GPA for transfer enrollment in this major is published beyond university transfer admission, under which Columbus campus applicants with 30 or more earned semester hours and a cumulative GPA of 2.5 or better are typically competitive. Direct enrollment does not guarantee admission to Ohio State itself. Because this is a sequential subject, students entering with junior standing should expect prerequisite sequences within the major to affect time to degree even though no transfer course list is published. Checked against official sources on 2027-01-01."],"recommendedCourses":[],"source":"https://undergrad.osu.edu/apply/transfer/admission-criteria/enrollment-criteria","sources":["https://undergrad.osu.edu/apply/transfer/admission-criteria/enrollment-criteria","https://undergrad.osu.edu/apply/transfer/admission-criteria","https://artsandsciences.osu.edu/academics/programs/majors"]},
  "ohio-state-university-58aaadd5-chemistry-genuine": {"requiredCourses":["Transfer condition — Chemistry (B.A. or B.S., College of Arts and Sciences) is not among the Arts and Sciences programs Ohio State lists as pre-major or selective for transfer students (in the natural, mathematical, social and behavioral sciences, actuarial science, computer and information science, data analytics, communication, international studies, journalism, and neuroscience enroll as pre-majors; some arts programs also enroll as pre-majors); Ohio State states transfer students directly enroll in the College of Arts and Sciences unless noted, so no major-specific prerequisite course list or minimum GPA for transfer enrollment in this major is published beyond university transfer admission, under which Columbus campus applicants with 30 or more earned semester hours and a cumulative GPA of 2.5 or better are typically competitive. Direct enrollment does not guarantee admission to Ohio State itself. Because this is a sequential subject, students entering with junior standing should expect prerequisite sequences within the major to affect time to degree even though no transfer course list is published. Checked against official sources on 2027-01-01."],"recommendedCourses":[],"source":"https://undergrad.osu.edu/apply/transfer/admission-criteria/enrollment-criteria","sources":["https://undergrad.osu.edu/apply/transfer/admission-criteria/enrollment-criteria","https://undergrad.osu.edu/apply/transfer/admission-criteria","https://artsandsciences.osu.edu/academics/programs/majors"]},
  "ohio-state-university-58aaadd5-physics-genuine": {"requiredCourses":["Transfer condition — Physics (B.S., College of Arts and Sciences) is not among the Arts and Sciences programs Ohio State lists as pre-major or selective for transfer students (in the natural, mathematical, social and behavioral sciences, actuarial science, computer and information science, data analytics, communication, international studies, journalism, and neuroscience enroll as pre-majors; some arts programs also enroll as pre-majors); Ohio State states transfer students directly enroll in the College of Arts and Sciences unless noted, so no major-specific prerequisite course list or minimum GPA for transfer enrollment in this major is published beyond university transfer admission, under which Columbus campus applicants with 30 or more earned semester hours and a cumulative GPA of 2.5 or better are typically competitive. Direct enrollment does not guarantee admission to Ohio State itself. Because this is a sequential subject, students entering with junior standing should expect prerequisite sequences within the major to affect time to degree even though no transfer course list is published. Checked against official sources on 2027-01-01."],"recommendedCourses":[],"source":"https://undergrad.osu.edu/apply/transfer/admission-criteria/enrollment-criteria","sources":["https://undergrad.osu.edu/apply/transfer/admission-criteria/enrollment-criteria","https://undergrad.osu.edu/apply/transfer/admission-criteria","https://artsandsciences.osu.edu/academics/programs/majors"]},
  "ohio-state-university-58aaadd5-mathematics-genuine": {"requiredCourses":["Transfer condition — Mathematics (B.S., College of Arts and Sciences) is not among the Arts and Sciences programs Ohio State lists as pre-major or selective for transfer students (in the natural, mathematical, social and behavioral sciences, actuarial science, computer and information science, data analytics, communication, international studies, journalism, and neuroscience enroll as pre-majors; some arts programs also enroll as pre-majors); Ohio State states transfer students directly enroll in the College of Arts and Sciences unless noted, so no major-specific prerequisite course list or minimum GPA for transfer enrollment in this major is published beyond university transfer admission, under which Columbus campus applicants with 30 or more earned semester hours and a cumulative GPA of 2.5 or better are typically competitive. Direct enrollment does not guarantee admission to Ohio State itself. Because this is a sequential subject, students entering with junior standing should expect prerequisite sequences within the major to affect time to degree even though no transfer course list is published. Checked against official sources on 2027-01-01."],"recommendedCourses":[],"source":"https://undergrad.osu.edu/apply/transfer/admission-criteria/enrollment-criteria","sources":["https://undergrad.osu.edu/apply/transfer/admission-criteria/enrollment-criteria","https://undergrad.osu.edu/apply/transfer/admission-criteria","https://artsandsciences.osu.edu/academics/programs/majors"]},
  "ohio-state-university-58aaadd5-statistics-genuine": {"requiredCourses":["Transfer condition — Statistics (B.S., College of Arts and Sciences) is not among the Arts and Sciences programs Ohio State lists as pre-major or selective for transfer students (in the natural, mathematical, social and behavioral sciences, actuarial science, computer and information science, data analytics, communication, international studies, journalism, and neuroscience enroll as pre-majors; some arts programs also enroll as pre-majors); Ohio State states transfer students directly enroll in the College of Arts and Sciences unless noted, so no major-specific prerequisite course list or minimum GPA for transfer enrollment in this major is published beyond university transfer admission, under which Columbus campus applicants with 30 or more earned semester hours and a cumulative GPA of 2.5 or better are typically competitive. Direct enrollment does not guarantee admission to Ohio State itself. Because this is a sequential subject, students entering with junior standing should expect prerequisite sequences within the major to affect time to degree even though no transfer course list is published. Checked against official sources on 2027-01-01."],"recommendedCourses":[],"source":"https://undergrad.osu.edu/apply/transfer/admission-criteria/enrollment-criteria","sources":["https://undergrad.osu.edu/apply/transfer/admission-criteria/enrollment-criteria","https://undergrad.osu.edu/apply/transfer/admission-criteria","https://artsandsciences.osu.edu/academics/programs/majors"]},
  "ohio-state-university-58aaadd5-philosophy-genuine": {"requiredCourses":["Transfer condition — Philosophy (B.A., College of Arts and Sciences) is not among the Arts and Sciences programs Ohio State lists as pre-major or selective for transfer students (in the natural, mathematical, social and behavioral sciences, actuarial science, computer and information science, data analytics, communication, international studies, journalism, and neuroscience enroll as pre-majors; some arts programs also enroll as pre-majors); Ohio State states transfer students directly enroll in the College of Arts and Sciences unless noted, so no major-specific prerequisite course list or minimum GPA for transfer enrollment in this major is published beyond university transfer admission, under which Columbus campus applicants with 30 or more earned semester hours and a cumulative GPA of 2.5 or better are typically competitive. Direct enrollment does not guarantee admission to Ohio State itself. Checked against official sources on 2027-01-01."],"recommendedCourses":[],"source":"https://undergrad.osu.edu/apply/transfer/admission-criteria/enrollment-criteria","sources":["https://undergrad.osu.edu/apply/transfer/admission-criteria/enrollment-criteria","https://undergrad.osu.edu/apply/transfer/admission-criteria","https://artsandsciences.osu.edu/academics/programs/majors"]},
  "ohio-state-university-58aaadd5-communications-genuine": {"requiredCourses":["Transfer condition — Communication (B.A., School of Communication, College of Arts and Sciences; Ohio State's official major name is Communication, not Communications) is a selective pre-major program. Transfer students typically begin their first semester at Ohio State as pre-communication majors, complete the two pre-major courses COMM 1100 and COMM 1101 with a grade of C- or better in both (direct equivalents are permitted if the credit is posted to the Ohio State record by the application deadline), and then apply for admission to the major and a specialization. Admission is competitive, based on cumulative GPA, pre-major course completion, and enrollment capacity, GPA cutoffs fluctuate with each applicant pool, and major admission is not guaranteed; Ohio State publishes no fixed minimum GPA and no transfer prerequisite course requirement for entering the pre-major. Checked against official sources on 2027-01-01."],"recommendedCourses":["Communication in Society (COMM 1100 equivalent)","History of Communication (COMM 1101 equivalent)"],"source":"https://comm.osu.edu/undergraduate/pre-major/declaring","sources":["https://comm.osu.edu/undergraduate/pre-major/declaring","https://undergrad.osu.edu/apply/transfer/admission-criteria/enrollment-criteria"]},
  "ohio-state-university-58aaadd5-public-health-genuine": {"requiredCourses":["Transfer condition — Public Health (Bachelor of Science in Public Health, College of Public Health) is a real major with specializations including environmental public health, public health methods, and public health sociology. Ohio State's transfer enrollment page states transfer students with at least 30 transferable semester hours and at least a 2.5 GPA on all previous coursework enroll as pre-majors, while the College of Public Health states admitted transfer students with a 2.5 GPA from their previous institution who have completed PUBHLTH 2010 (Critical Issues in Global Public Health) with a grade of C or higher are directly admitted to the major, and students below a 2.5 GPA (but at or above 2.0) or who have not completed PUBHLTH 2010 are admitted as pre-majors and switched into the major once the requirements are met, so PUBHLTH 2010 is a direct-admission condition rather than a requirement to transfer. The College of Public Health also states a minimum of 30 credit hours is required to transfer. Checked against official sources on 2027-01-01."],"recommendedCourses":["Critical Issues in Global Public Health (PUBHLTH 2010 equivalent)"],"source":"https://cph.osu.edu/students/undergraduate/student-handbook/admissions","sources":["https://cph.osu.edu/students/undergraduate/student-handbook/admissions","https://undergrad.osu.edu/apply/transfer/admission-criteria/enrollment-criteria"]},
  "ohio-state-university-58aaadd5-nursing-genuine": {"requiredCourses":["Transfer condition — Nursing (B.S.N., traditional program, College of Nursing) requires a separate application and admits once per year for autumn; enrollment in the B.S.N. major is not granted by admission to Ohio State. Transfer students with at least 30 transferable semester hours and a 3.2 GPA are enrolled in the pre-nursing major, and applicants to the B.S.N. must meet minimum eligibility requirements of a 3.2 cumulative college GPA, completion of at least 30 undergraduate credit hours, and completion of the seven listed prerequisite courses with a grade of C+ or higher by the transcript deadline. Prerequisite courses taken elsewhere must be direct equivalents of the listed Ohio State courses, and students at institutions without plus/minus grading must earn a B or higher in each prerequisite. The program is highly competitive with more applicants than seats, so meeting the minimums does not guarantee admission, and pre-nursing majors at Ohio State receive priority consideration for remaining seats before transfer students. Checked against official sources on 2027-01-01.","Biology with lab (BIOLOGY 1101, 1102, 1110, 1113, or 1114 equivalent)","Chemistry with lab (direct equivalent of a listed Ohio State course: CHEM 1110, 1206+1208, 1210, 1220, 1610, 1620, 1910H, 1920H, 2510, 2520, 2610, 2620, 2910H, or BIOCHEM 2210)","Human Anatomy with lab (ANATOMY 2300 or 3300, or EEOB 2511 equivalent)","Human Physiology (EEOB 2520, PHR 3100, or PHYSIO 3101/3102/3200 equivalent)","English Composition (ENGLISH 1110 equivalent)","Introduction to Psychology (PSYCH 1100 equivalent)","Introduction to Sociology (SOCIOL 1101 or 1102, or RURLSOC 1500 equivalent)"],"recommendedCourses":[],"source":"https://nursing.osu.edu/academics/undergraduate/bachelor-science-nursing/bsn-admissions/traditional-bsn-pathway-admissions","sources":["https://nursing.osu.edu/academics/undergraduate/bachelor-science-nursing/bsn-admissions/traditional-bsn-pathway-admissions","https://undergrad.osu.edu/apply/transfer/admission-criteria/enrollment-criteria"]},
  "ohio-state-university-58aaadd5-international-relations-genuine": {"requiredCourses":["Transfer condition — Ohio State has no International Relations major; the corresponding major is International Studies (B.A. or B.S., College of Arts and Sciences), which Ohio State's transfer enrollment page lists among the social and behavioral science programs whose students enroll as pre-majors, while the International Studies major page states students can declare the major by meeting with a program academic advisor. Because these official pages do not publish a consistent major-specific prerequisite course list or minimum GPA for transfer enrollment, required preparation courses cannot be confirmed from official sources and this entry should be treated as needing official confirmation before relying on it."],"recommendedCourses":[],"source":"https://undergrad.osu.edu/apply/transfer/admission-criteria/enrollment-criteria","sources":["https://undergrad.osu.edu/apply/transfer/admission-criteria/enrollment-criteria","https://undergrad.osu.edu/apply/transfer/admission-criteria","https://artsandsciences.osu.edu/academics/programs/majors"],"verified":false},
  // Texas A&M majors verified 2027-01-01 (admissions.tamu.edu Transfer
  // Course Sheets list, department and catalog pages): only majors
  // whose gates are published on official pages are verified; the
  // rest carry verified:false until their course sheets are read.
  "texas-a-m-computer-science-bs-69339f08": {"requiredCourses":["Transfer condition — Computer Science is offered as a B.S. in the College of Engineering, and Texas A&M publishes a major-specific 2026-2027 Transfer Course Sheet for it; the department states that the minimum GPA and the specific courses required for admission are described in that sheet, and those figures could not be confirmed from official sources in this verification, so this entry needs official confirmation before relying on it. The university-wide minimum is a 2.5 GPA on at least 24 graded transferable hours at the time of application, successful applicants show strong performance in college-level math and science, and prior programming coursework is advantageous but not a transfer requirement. Meeting minimum requirements does not guarantee admission."],"recommendedCourses":["Computer programming, preferably Java or C++ (advantageous but not required)"],"source":"https://engineering.tamu.edu/cse/admissions-and-aid/undergraduate-admissions/undergraduate-transfers.html","sources":["https://engineering.tamu.edu/cse/admissions-and-aid/undergraduate-admissions/undergraduate-transfers.html","https://www.tamu.edu/admissions/how-to-apply/apply-as-transfer.html"],"verified":false},
  "texas-a-m-computer-science-ba-46e1bdb2": {"requiredCourses":["Transfer condition — Computer Science is also offered as a B.A. in the College of Engineering, separate from the B.S., and Texas A&M publishes a major-specific 2026-2027 Transfer Course Sheet for it; the department states that the minimum GPA and the specific courses required for admission are described in that sheet, and those figures could not be confirmed from official sources in this verification, so this entry needs official confirmation before relying on it. The university-wide minimum is a 2.5 GPA on at least 24 graded transferable hours at the time of application, successful applicants show strong performance in college-level math and science, and prior programming coursework is advantageous but not a transfer requirement. Meeting minimum requirements does not guarantee admission."],"recommendedCourses":["Computer programming, preferably Java or C++ (advantageous but not required)"],"source":"https://engineering.tamu.edu/cse/admissions-and-aid/undergraduate-admissions/undergraduate-transfers.html","sources":["https://engineering.tamu.edu/cse/admissions-and-aid/undergraduate-admissions/undergraduate-transfers.html","https://www.tamu.edu/admissions/how-to-apply/apply-as-transfer.html"],"verified":false},
  "texas-a-m-computer-engineering-59b984f6": {"requiredCourses":["Transfer condition — Computer Engineering (B.S.) is offered through the Department of Computer Science and Engineering, and Texas A&M publishes a major-specific 2026-2027 Transfer Course Sheet for it; the department states that the minimum GPA and the specific courses required for admission are described in that sheet, and those figures could not be confirmed from official sources in this verification, so this entry needs official confirmation before relying on it. The university-wide minimum is a 2.5 GPA on at least 24 graded transferable hours at the time of application, and successful applicants show strong performance in college-level math and science. Meeting minimum requirements does not guarantee admission."],"recommendedCourses":[],"source":"https://engineering.tamu.edu/cse/admissions-and-aid/undergraduate-admissions/undergraduate-transfers.html","sources":["https://engineering.tamu.edu/cse/admissions-and-aid/undergraduate-admissions/undergraduate-transfers.html","https://www.tamu.edu/admissions/how-to-apply/apply-as-transfer.html"],"verified":false},
  "texas-a-m-electrical-engineering-a984929b": {"requiredCourses":["Transfer condition — Electrical Engineering is offered in the College of Engineering and Texas A&M publishes a major-specific 2026-2027 Transfer Course Sheet for it, but the major-specific minimum GPA, credit-hour range, and required courses could not be confirmed from official sources in this verification, so this entry needs official confirmation before relying on it. The university-wide minimum is a 2.5 GPA on at least 24 graded transferable hours at the time of application, competitive engineering applicants have grades of A or B in math and science classes, and meeting minimum requirements does not guarantee admission."],"recommendedCourses":[],"source":"https://admissions.tamu.edu/resources/future-students/transfer-students.html","sources":["https://admissions.tamu.edu/resources/future-students/transfer-students.html","https://www.tamu.edu/admissions/how-to-apply/apply-as-transfer.html"],"verified":false},
  "texas-a-m-6e734225-mechanical-engineering-genuine": {"requiredCourses":["Transfer condition — Mechanical Engineering applicants are expected to have completed most of the courses equivalent to those taken by freshmen in the program: the listed pre-engineering courses, each with a grade of B or better, plus a computer programming course, which the department states is required for successful applicants (in order of preference: Python, MATLAB, and C++). Physics for Engineers II must be complete or in progress at the time of application, and trigonometry and pre-calculus are transferable but do not satisfy the mathematics requirements. The department page publishes no major-specific minimum GPA; the university-wide minimum is a 2.5 GPA on at least 24 graded transferable hours at the time of application, review is holistic, and meeting minimum requirements does not guarantee admission. Checked against official sources on 2027-01-01.","Engineering Math I (MATH 151 equivalent)","Engineering Math II (MATH 152 equivalent)","Physics for Engineers I (PHYS 206 equivalent)","Physics for Engineers II (PHYS 207 equivalent)","Chemistry for Engineers with lab (CHEM 107/117 or CHEM 120 equivalent)","Composition and Rhetoric (ENGL 103 or ENGL 104 equivalent)","Computer programming course, in order of preference Python, MATLAB, or C++"],"recommendedCourses":[],"source":"https://engineering.tamu.edu/mechanical/admissions-and-aid/admission-guidelines.html","sources":["https://engineering.tamu.edu/mechanical/admissions-and-aid/admission-guidelines.html","https://www.tamu.edu/admissions/how-to-apply/apply-as-transfer.html"]},
  "texas-a-m-civil-engineering-713e3afe": {"requiredCourses":["Transfer condition — Civil Engineering transfer applicants must list Civil Engineering as the first-choice major and meet a minimum cumulative GPA of 3.5, with grades of B or better in equivalents of Engineering Math I, Physics for Engineers I, and Chemistry I, and B or better in any subsequent math, science, or engineering courses. Applicants who are taking Engineering Math I, Physics for Engineers I, or the chemistry requirement in the application semester are denied without end-of-semester re-review, so these courses should be finished before applying; Engineering Math II and Composition and Rhetoric are preferred but not part of the stated minimum. The university-wide minimum is at least 24 graded transferable hours at the time of application, and meeting minimum requirements does not guarantee admission. Where a CHEM 107/117 equivalent is not offered, the department accepts a CHEM 120 equivalent instead. Checked against official sources on 2027-01-01.","Engineering Math I (MATH 151 equivalent)","Physics for Engineers I (PHYS 206 or PHYS 218 equivalent)","General Chemistry I (CHEM 119 equivalent)"],"recommendedCourses":["Engineering Math II (MATH 152 equivalent)","Composition and Rhetoric (ENGL 103 equivalent)"],"source":"https://engineering.tamu.edu/civil/admissions-and-aid/transferring.html","sources":["https://engineering.tamu.edu/civil/admissions-and-aid/transferring.html","https://www.tamu.edu/admissions/how-to-apply/apply-as-transfer.html"]},
  "texas-a-m-chemical-engineering-e8aabba4": {"requiredCourses":["Transfer condition — Chemical Engineering transfer applicants must list Chemical Engineering as the first-choice major and meet a minimum cumulative GPA of 3.5, with grades of B or better in equivalents of the listed courses and B or better in any subsequent math, science, or engineering courses. Applicants taking Engineering Math II, Physics for Engineers II, or General Chemistry II in the application semester are denied without re-review, so the full list should be completed before applying. The university-wide minimum is at least 24 graded transferable hours at the time of application, and meeting minimum requirements does not guarantee admission. Checked against official sources on 2027-01-01.","Engineering Math I (MATH 151 equivalent)","Engineering Math II (MATH 152 equivalent)","Physics for Engineers I (PHYS 206 equivalent)","Physics for Engineers II (PHYS 207 equivalent)","General Chemistry I (CHEM 119 equivalent)","General Chemistry II (CHEM 120 equivalent)","Composition and Rhetoric (ENGL 103 or ENGL 104 equivalent)"],"recommendedCourses":[],"source":"https://engineering.tamu.edu/chemical/admissions-and-aid/undergraduate-admissions/transferring.html","sources":["https://engineering.tamu.edu/chemical/admissions-and-aid/undergraduate-admissions/transferring.html","https://www.tamu.edu/admissions/how-to-apply/apply-as-transfer.html"]},
  "texas-a-m-biomedical-engineering-225ce6ea": {"requiredCourses":["Transfer condition — Biomedical Engineering transfer applicants must complete equivalents of the listed courses, each with a grade of C or better, and since fall 2023 must hold a minimum cumulative GPA of 3.75 as well as a minimum GPA of 3.75 across the listed courses, calculated using the highest grade received in each course. The university-wide minimum is at least 24 graded transferable hours at the time of application. Space in the department is limited and meeting these minimum requirements does not guarantee admission. Checked against official sources on 2027-01-01.","Composition and Rhetoric (ENGL 103 or ENGL 104 equivalent)","Engineering Math I (MATH 151 equivalent)","Engineering Math II (MATH 152 equivalent)","Physics for Engineers I (PHYS 206 equivalent)","Physics for Engineers II (PHYS 207 equivalent)","General Chemistry I (CHEM 119 or CHEM 107/117 equivalent)","General Chemistry II (CHEM 120 equivalent)"],"recommendedCourses":[],"source":"https://engineering.tamu.edu/biomedical/admissions-and-aid/transferring.html","sources":["https://engineering.tamu.edu/biomedical/admissions-and-aid/transferring.html","https://www.tamu.edu/admissions/how-to-apply/apply-as-transfer.html"]},
  "texas-a-m-industrial-engineering-43d58bcc": {"requiredCourses":["Transfer condition — Industrial Engineering is offered in the College of Engineering and Texas A&M publishes a major-specific 2026-2027 Transfer Course Sheet for it, but the major-specific minimum GPA, credit-hour range, and required courses could not be confirmed from official sources in this verification, so this entry needs official confirmation before relying on it. The university-wide minimum is a 2.5 GPA on at least 24 graded transferable hours at the time of application, competitive engineering applicants have grades of A or B in math and science classes, and meeting minimum requirements does not guarantee admission."],"recommendedCourses":[],"source":"https://admissions.tamu.edu/resources/future-students/transfer-students.html","sources":["https://admissions.tamu.edu/resources/future-students/transfer-students.html","https://www.tamu.edu/admissions/how-to-apply/apply-as-transfer.html"],"verified":false},
  "texas-a-m-aerospace-engineering-11a14b83": {"requiredCourses":["Transfer condition — Aerospace Engineering is offered in the College of Engineering and Texas A&M publishes a major-specific 2026-2027 Transfer Course Sheet for it, but the major-specific minimum GPA, credit-hour range, and required courses could not be confirmed from official sources in this verification, so this entry needs official confirmation before relying on it. The university-wide minimum is a 2.5 GPA on at least 24 graded transferable hours at the time of application, competitive engineering applicants have grades of A or B in math and science classes, and meeting minimum requirements does not guarantee admission."],"recommendedCourses":[],"source":"https://admissions.tamu.edu/resources/future-students/transfer-students.html","sources":["https://admissions.tamu.edu/resources/future-students/transfer-students.html","https://www.tamu.edu/admissions/how-to-apply/apply-as-transfer.html"],"verified":false},
  "texas-a-m-architectural-engineering-1a75488b": {"requiredCourses":["Transfer condition — Architectural Engineering (B.S.) is offered in the College of Engineering and Texas A&M publishes a major-specific 2026-2027 Transfer Course Sheet for it, but the major-specific minimum GPA, credit-hour range, and required courses could not be confirmed from official sources in this verification, so this entry needs official confirmation before relying on it. The university-wide minimum is a 2.5 GPA on at least 24 graded transferable hours at the time of application, competitive engineering applicants have grades of A or B in math and science classes, and meeting minimum requirements does not guarantee admission."],"recommendedCourses":[],"source":"https://admissions.tamu.edu/resources/future-students/transfer-students.html","sources":["https://admissions.tamu.edu/resources/future-students/transfer-students.html","https://www.tamu.edu/admissions/how-to-apply/apply-as-transfer.html"],"verified":false},
  "texas-a-m-environmental-engineering-70940da7": {"requiredCourses":["Transfer condition — Environmental Engineering (B.S.) is offered through the Zachry Department of Civil and Environmental Engineering and Texas A&M publishes a major-specific 2026-2027 Transfer Course Sheet for it, but the major-specific minimum GPA, credit-hour range, and required courses could not be confirmed from official sources in this verification, so this entry needs official confirmation before relying on it. The university-wide minimum is a 2.5 GPA on at least 24 graded transferable hours at the time of application, competitive engineering applicants have grades of A or B in math and science classes, and meeting minimum requirements does not guarantee admission."],"recommendedCourses":[],"source":"https://admissions.tamu.edu/resources/future-students/transfer-students.html","sources":["https://admissions.tamu.edu/resources/future-students/transfer-students.html","https://www.tamu.edu/admissions/how-to-apply/apply-as-transfer.html"],"verified":false},
  "texas-a-m-interdisciplinary-engineering-cfdd66cb": {"requiredCourses":["Transfer condition — Interdisciplinary Engineering (B.S.) is a tailored engineering major in the College of Engineering, and Texas A&M publishes a major-specific 2026-2027 Transfer Course Sheet for it, but the major-specific minimum GPA, credit-hour range, and required courses could not be confirmed from official sources in this verification, so this entry needs official confirmation before relying on it. The university-wide minimum is a 2.5 GPA on at least 24 graded transferable hours at the time of application, competitive engineering applicants have grades of A or B in math and science classes, and meeting minimum requirements does not guarantee admission."],"recommendedCourses":[],"source":"https://admissions.tamu.edu/resources/future-students/transfer-students.html","sources":["https://admissions.tamu.edu/resources/future-students/transfer-students.html","https://www.tamu.edu/admissions/how-to-apply/apply-as-transfer.html"],"verified":false},
  "texas-a-m-manufacturing-mechanical-engineering-technology-mm-79e09f39": {"requiredCourses":["Transfer condition — Manufacturing and Mechanical Engineering Technology (B.S.) is offered in the College of Engineering and Texas A&M publishes a major-specific 2026-2027 Transfer Course Sheet for it, but the major-specific minimum GPA, credit-hour range, and required courses could not be confirmed from official sources in this verification, so this entry needs official confirmation before relying on it. The university-wide minimum is a 2.5 GPA on at least 24 graded transferable hours at the time of application, and meeting minimum requirements does not guarantee admission."],"recommendedCourses":[],"source":"https://admissions.tamu.edu/resources/future-students/transfer-students.html","sources":["https://admissions.tamu.edu/resources/future-students/transfer-students.html","https://www.tamu.edu/admissions/how-to-apply/apply-as-transfer.html"],"verified":false},
  "texas-a-m-materials-science-engineering-7724eb96": {"requiredCourses":["Transfer condition — Materials Science and Engineering (B.S.) is offered in the College of Engineering and Texas A&M publishes a major-specific 2026-2027 Transfer Course Sheet for it, but the major-specific minimum GPA, credit-hour range, and required courses could not be confirmed from official sources in this verification, so this entry needs official confirmation before relying on it. The university-wide minimum is a 2.5 GPA on at least 24 graded transferable hours at the time of application, competitive engineering applicants have grades of A or B in math and science classes, and meeting minimum requirements does not guarantee admission."],"recommendedCourses":[],"source":"https://admissions.tamu.edu/resources/future-students/transfer-students.html","sources":["https://admissions.tamu.edu/resources/future-students/transfer-students.html","https://www.tamu.edu/admissions/how-to-apply/apply-as-transfer.html"],"verified":false},
  "texas-a-m-nuclear-engineering-0ec6b231": {"requiredCourses":["Transfer condition — Nuclear Engineering (B.S.) is offered in the College of Engineering and Texas A&M publishes a major-specific 2026-2027 Transfer Course Sheet for it, but the major-specific minimum GPA, credit-hour range, and required courses could not be confirmed from official sources in this verification, so this entry needs official confirmation before relying on it. The university-wide minimum is a 2.5 GPA on at least 24 graded transferable hours at the time of application, competitive engineering applicants have grades of A or B in math and science classes, and meeting minimum requirements does not guarantee admission."],"recommendedCourses":[],"source":"https://admissions.tamu.edu/resources/future-students/transfer-students.html","sources":["https://admissions.tamu.edu/resources/future-students/transfer-students.html","https://www.tamu.edu/admissions/how-to-apply/apply-as-transfer.html"],"verified":false},
  "texas-a-m-petroleum-engineering-2268614f": {"requiredCourses":["Transfer condition — Petroleum Engineering transfer applicants need a minimum of 24 transfer hours and must complete equivalents of the listed required courses by the transfer application deadline, each with at least a grade of C; the department states that B or better is really needed to be competitive and that meeting the minimum requirements does not guarantee admission. Courses in progress in the application semester are not considered, so the required list should be finished before applying. The university-wide minimum is a 2.5 GPA on at least 24 graded transferable hours at the time of application. Where a CHEM 107/117 equivalent is not offered, the department accepts a CHEM 120 equivalent instead. Checked against official sources on 2027-01-01.","Engineering Math I (MATH 151 equivalent)","Engineering Math II (MATH 152 equivalent)","Physics for Engineers I (PHYS 206 equivalent)","Chemistry for Engineers with lab (CHEM 107/117 equivalent)","Composition and Rhetoric (ENGL 104 equivalent)"],"recommendedCourses":[],"source":"https://engineering.tamu.edu/petroleum/academics/degrees/undergraduate/undergraduate-transfer-students.html","sources":["https://engineering.tamu.edu/petroleum/academics/degrees/undergraduate/undergraduate-transfer-students.html","https://www.tamu.edu/admissions/how-to-apply/apply-as-transfer.html"]},
  "texas-a-m-6e734225-business-administration-genuine": {"requiredCourses":["Transfer condition — Transfer applicants to the Mays Business School select lower-level Business (BUAD) on the admissions application and identify their intended upper-level major, such as Finance, Accounting, Marketing, or Management, in the application essay; those fields are upper-level B.B.A. majors entered after admission to Mays, not separate transfer majors. Mays admits transfer applicants for summer or fall only, second-choice majors are not considered, and applicants are instructed not to accept admission to a non-business major expecting to change into Mays later. The listed courses are the catalog requirements for entry to an upper-level B.B.A. major after admission, shown as recommended preparation; the BUAD transfer course sheet minimum GPA and required coursework could not be confirmed from official sources in this verification, so this entry needs official confirmation before relying on it. The university-wide minimum is a 2.5 GPA on at least 24 graded transferable hours at the time of application, and meeting minimum requirements does not guarantee admission."],"recommendedCourses":["Introductory Accounting (ACCT 229 equivalent)","Principles of Economics, microeconomics (ECON 202 equivalent)","Principles of Economics, macroeconomics (ECON 203 equivalent)","Mathematics for Business and Social Sciences (MATH 140 equivalent)","Business Calculus (MATH 142 equivalent)"],"source":"https://admissions.tamu.edu/resources/future-students/transfer-students.html","sources":["https://admissions.tamu.edu/resources/future-students/transfer-students.html","https://www.tamu.edu/admissions/how-to-apply/apply-as-transfer.html","https://catalog.tamu.edu/undergraduate/business/"],"verified":false},
  "texas-a-m-6e734225-economics-genuine": {"requiredCourses":["Transfer condition — The Department of Economics accepts off-campus transfer applicants into the Bachelor of Arts (B.A.) track only; there is no option to transfer directly into the B.S. program. Texas A&M publishes a B.A. Economics 2026-2027 Transfer Course Sheet with the minimum GPA, required transferable hours, and mandatory prerequisite coursework, but those figures could not be confirmed from official sources in this verification, so this entry needs official confirmation before relying on it. The university-wide minimum is a 2.5 GPA on at least 24 graded transferable hours at the time of application, and meeting minimum requirements does not guarantee admission."],"recommendedCourses":[],"source":"https://artsci.tamu.edu/economics/academics/undergraduate/prospective-students/transfer-requirements.html","sources":["https://artsci.tamu.edu/economics/academics/undergraduate/prospective-students/transfer-requirements.html","https://www.tamu.edu/admissions/how-to-apply/apply-as-transfer.html"],"verified":false},
  "texas-a-m-6e734225-psychology-genuine": {"requiredCourses":["Transfer condition — Psychology is offered as a B.A. and a B.S. with the same core transfer gate on the 2026-2027 Transfer Course Sheet: a minimum GPA of 3.0, between 24 and 60 transferable hours completed at the time of application, the listed required courses completed with a grade of B or better, and no second-choice consideration. Applicants should have completed a full semester course load of at least 12 transferable hours after high school, credit by examination does not count toward the 24 hours, and B.A. applicants with 60 or more hours must complete two semesters of the same foreign language before transferring. Meeting minimum requirements does not guarantee admission. Checked against official sources on 2027-01-01.","Rhetoric and Composition (ENGL 104 equivalent)","Core-approved Mathematics (college algebra MATH 1314/1414 and MATH 102 equivalents excluded)","General Psychology (PBSI 107 equivalent)","Statistical Methods in Psychology (PBSI 245 equivalent)","Introduction to Behavioral and Cognitive Neuroscience (PBSI 235 equivalent)"],"recommendedCourses":["Foreign Language I and II for the B.A. (for example SPAN 101 and SPAN 102 equivalents)"],"source":"https://artsci.tamu.edu/psychological-brain-sciences/_files/_documents/transfer/2026-2027-ba-psyc-transfer.pdf","sources":["https://artsci.tamu.edu/psychological-brain-sciences/_files/_documents/transfer/2026-2027-ba-psyc-transfer.pdf","https://www.tamu.edu/admissions/how-to-apply/apply-as-transfer.html","https://artsci.tamu.edu/psychological-brain-sciences/_files/_documents/transfer/2026-2027-bs-psyc-transfer.pdf"]},
  "texas-a-m-6e734225-political-science-genuine": {"requiredCourses":["Transfer condition — Political Science is offered as a B.A. and a B.S. in the Bush School of Government and Public Service, and Texas A&M publishes separate 2026-2027 Transfer Course Sheets for each, but the major-specific minimum GPA, credit-hour range, and required courses could not be confirmed from official sources in this verification, so this entry needs official confirmation before relying on it. The university-wide minimum is a 2.5 GPA on at least 24 graded transferable hours at the time of application, and meeting minimum requirements does not guarantee admission."],"recommendedCourses":[],"source":"https://admissions.tamu.edu/resources/future-students/transfer-students.html","sources":["https://admissions.tamu.edu/resources/future-students/transfer-students.html","https://www.tamu.edu/admissions/how-to-apply/apply-as-transfer.html"],"verified":false},
  "texas-a-m-6e734225-sociology-genuine": {"requiredCourses":["Transfer condition — Sociology is offered as a B.A. and a B.S. in the College of Arts and Sciences, and Texas A&M publishes separate 2026-2027 Transfer Course Sheets for each, but the major-specific minimum GPA, credit-hour range, and required courses could not be confirmed from official sources in this verification, so this entry needs official confirmation before relying on it. The university-wide minimum is a 2.5 GPA on at least 24 graded transferable hours at the time of application, and meeting minimum requirements does not guarantee admission."],"recommendedCourses":[],"source":"https://admissions.tamu.edu/resources/future-students/transfer-students.html","sources":["https://admissions.tamu.edu/resources/future-students/transfer-students.html","https://www.tamu.edu/admissions/how-to-apply/apply-as-transfer.html"],"verified":false},
  "texas-a-m-6e734225-history-genuine": {"requiredCourses":["Transfer condition — History is offered as a B.A. and a B.S. in the College of Arts and Sciences, and Texas A&M publishes separate 2026-2027 Transfer Course Sheets for each, but the major-specific minimum GPA, credit-hour range, and required courses could not be confirmed from official sources in this verification, so this entry needs official confirmation before relying on it. The university-wide minimum is a 2.5 GPA on at least 24 graded transferable hours at the time of application, and meeting minimum requirements does not guarantee admission."],"recommendedCourses":[],"source":"https://admissions.tamu.edu/resources/future-students/transfer-students.html","sources":["https://admissions.tamu.edu/resources/future-students/transfer-students.html","https://www.tamu.edu/admissions/how-to-apply/apply-as-transfer.html"],"verified":false},
  "texas-a-m-6e734225-english-genuine": {"requiredCourses":["Transfer condition — English is offered as a B.A. in the College of Arts and Sciences, and Texas A&M publishes a 2026-2027 Transfer Course Sheet for it; the department page confirms the college minimum of 24 graded transferable hours with a transfer GPA of 2.75, but the major-specific required courses and credit-hour maximum could not be confirmed from official sources in this verification, so this entry needs official confirmation before relying on it. Meeting minimum requirements does not guarantee admission."],"recommendedCourses":[],"source":"https://artsci.tamu.edu/english/academics/undergraduate/advising/prospective.html","sources":["https://artsci.tamu.edu/english/academics/undergraduate/advising/prospective.html","https://www.tamu.edu/admissions/how-to-apply/apply-as-transfer.html"],"verified":false},
  "texas-a-m-6e734225-communications-genuine": {"requiredCourses":["Transfer condition — The official major name is Communication, offered as a B.A. and a B.S. in the College of Arts and Sciences. The department publishes transfer review requirements of a minimum of 24 graded hours completed after high school, a maximum of 75 hours, and a minimum GPA of 3.0. Texas A&M also publishes separate 2026-2027 Transfer Course Sheets for the B.A. and B.S.; their required course lists could not be confirmed from official sources in this verification, so no required courses are listed here. Meeting minimum requirements does not guarantee admission."],"recommendedCourses":[],"source":"https://artsci.tamu.edu/comm-journalism/academics/undergraduate/prospective-students.html","sources":["https://artsci.tamu.edu/comm-journalism/academics/undergraduate/prospective-students.html","https://www.tamu.edu/admissions/how-to-apply/apply-as-transfer.html","https://admissions.tamu.edu/resources/future-students/transfer-students.html"],"verified":false},
  "texas-a-m-6e734225-biology-genuine": {"requiredCourses":["Transfer condition — Biology is offered as a B.A. and a B.S., and the department requires an overall transfer GPA of at least 3.0 with the listed preparation: Biology I and II and Chemistry I and II each completed with no grade below B and a subject GPA of at least 3.0, Calculus I with a grade of C or better, and Calculus II or introductory statistics with a grade of C or better. Additional coursework in biology, chemistry, and mathematics is included in the subject GPA review. The university-wide minimum is at least 24 graded transferable hours at the time of application, and meeting minimum requirements does not guarantee admission. Checked against official sources on 2027-01-01.","General Biology I (BIOL 111 equivalent)","General Biology II (BIOL 112 equivalent)","General Chemistry I (CHEM 119 equivalent)","General Chemistry II (CHEM 120 equivalent)","Engineering Math I or Calculus I (MATH 151 equivalent)","Engineering Math II or Calculus II, or Elementary Statistical Inference (MATH 152 or STAT 201 equivalent)"],"recommendedCourses":[],"source":"https://www.bio.tamu.edu/undergraduate-advising/","sources":["https://www.bio.tamu.edu/undergraduate-advising/","https://www.tamu.edu/admissions/how-to-apply/apply-as-transfer.html","https://admissions.tamu.edu/resources/future-students/transfer-students.html"]},
  "texas-a-m-6e734225-biochemistry-genuine": {"requiredCourses":["Transfer condition — Biochemistry is offered as a B.S. housed in the College of Agriculture and Life Sciences, not the College of Arts and Sciences, and Texas A&M publishes a 2026-2027 Transfer Course Sheet for it, but the major-specific minimum GPA, credit-hour range, and required courses could not be confirmed from official sources in this verification, so this entry needs official confirmation before relying on it. The university-wide minimum is a 2.5 GPA on at least 24 graded transferable hours at the time of application, and meeting minimum requirements does not guarantee admission."],"recommendedCourses":[],"source":"https://bcbp.tamu.edu/undergraduate/","sources":["https://bcbp.tamu.edu/undergraduate/","https://www.tamu.edu/admissions/how-to-apply/apply-as-transfer.html"],"verified":false},
  "texas-a-m-6e734225-chemistry-genuine": {"requiredCourses":["Transfer condition — Chemistry transfer applicants should complete 24 hours, but must have fewer than 90 hours, with a cumulative GPA of at least 3.00, and equivalents of Fundamentals of Chemistry I and II and eight hours of science and engineering calculus, Calculus I and II, each completed with a grade of B or better. Meeting minimum requirements does not guarantee admission. Checked against official sources on 2027-01-01.","Fundamentals of Chemistry I (CHEM 119 equivalent)","Fundamentals of Chemistry II (CHEM 120 equivalent)","Engineering Math I or Calculus I (MATH 151 equivalent)","Engineering Math II or Calculus II (MATH 152 equivalent)"],"recommendedCourses":[],"source":"https://artsci.tamu.edu/chemistry/academics/undergraduate/academic-requirements.html","sources":["https://artsci.tamu.edu/chemistry/academics/undergraduate/academic-requirements.html","https://www.tamu.edu/admissions/how-to-apply/apply-as-transfer.html"]},
  "texas-a-m-6e734225-physics-genuine": {"requiredCourses":["Transfer condition — Physics is offered as a B.A. and a B.S. in the College of Arts and Sciences, and Texas A&M publishes a 2026-2027 Transfer Course Sheet for it, but the major-specific minimum GPA, credit-hour range, and required courses could not be confirmed from official sources in this verification, so this entry needs official confirmation before relying on it. The university-wide minimum is a 2.5 GPA on at least 24 graded transferable hours at the time of application, and meeting minimum requirements does not guarantee admission."],"recommendedCourses":[],"source":"https://admissions.tamu.edu/resources/future-students/transfer-students.html","sources":["https://admissions.tamu.edu/resources/future-students/transfer-students.html","https://www.tamu.edu/admissions/how-to-apply/apply-as-transfer.html"],"verified":false},
  "texas-a-m-6e734225-mathematics-genuine": {"requiredCourses":["Transfer condition — Mathematics is offered as a B.A. and a B.S. under a single 2026-2027 Transfer Course Sheet: a minimum overall GPA of 3.0, between 24 and 90 transferable hours, second-choice eligible, and the listed required courses, which the sheet states should be completed with a grade of B or better. If AP credit is accepted for any listed course, additional mathematics or science must be taken with a B or better, the combined GPA in these courses must be at least 3.0, and other core curriculum coursework should be completed with a grade of C or better. Applicants should have completed two full semesters totaling 24 transferable hours after high school, and meeting minimum requirements does not guarantee admission. Checked against official sources on 2027-01-01.","Engineering Math I (MATH 151 equivalent)","Engineering Math II (MATH 152 equivalent)","Approved Science, 8 hours (for example General Chemistry I and II, Introductory Biology I and II, Astronomy, or calculus-based Physics Mechanics and Electricity and Magnetism equivalents)"],"recommendedCourses":[],"source":"https://artsci.tamu.edu/mathematics/academics/undergraduate/2026-2027-mathematics-bs-and-ba-tcs-updated.pdf","sources":["https://artsci.tamu.edu/mathematics/academics/undergraduate/2026-2027-mathematics-bs-and-ba-tcs-updated.pdf","https://www.tamu.edu/admissions/how-to-apply/apply-as-transfer.html"]},
  "texas-a-m-6e734225-statistics-genuine": {"requiredCourses":["Transfer condition — Statistics is offered as a B.S. in the College of Arts and Sciences, and Texas A&M publishes a 2026-2027 Transfer Course Sheet for it, but the major-specific minimum GPA, credit-hour range, and required courses could not be confirmed from official sources in this verification, so this entry needs official confirmation before relying on it. The department notes the B.S. usually takes a minimum of five semesters after transfer because of prerequisite sequencing and is offered in residence. The university-wide minimum is a 2.5 GPA on at least 24 graded transferable hours at the time of application, and meeting minimum requirements does not guarantee admission."],"recommendedCourses":[],"source":"https://artsci.tamu.edu/statistics/academics/undergraduate/index.html","sources":["https://artsci.tamu.edu/statistics/academics/undergraduate/index.html","https://www.tamu.edu/admissions/how-to-apply/apply-as-transfer.html"],"verified":false},
  "texas-a-m-6e734225-public-health-genuine": {"requiredCourses":["Transfer condition — Public Health (B.S.P.H.) in the School of Public Health requires a minimum GPA of 3.0 or higher with grades of C or better in all college coursework, completion of core curriculum coursework, and equivalents of the listed biology, chemistry, and mathematics courses. Summer admission is available only to applicants who are core complete at the time of application. The university-wide minimum is at least 24 graded transferable hours at the time of application, and meeting minimum requirements does not guarantee admission. Checked against official sources on 2027-01-01.","Introductory Biology I (BIOL 111 equivalent)","Introductory Biology II (BIOL 112 equivalent)","General Chemistry I (CHEM 119 equivalent)","Mathematics for Business and Social Sciences (MATH 140 equivalent)","Business Calculus (MATH 142 equivalent)"],"recommendedCourses":[],"source":"https://admissions.tamu.edu/resources/future-students/transfer-students.html","sources":["https://admissions.tamu.edu/resources/future-students/transfer-students.html","https://www.tamu.edu/admissions/how-to-apply/apply-as-transfer.html"]},
  "texas-a-m-6e734225-nursing-genuine": {"requiredCourses":["Transfer condition — Nursing is a Traditional B.S.N. entered after completing prerequisites, not a direct freshman major: applicants must complete at least 59 semester hours of prerequisite coursework before beginning the program, including core curriculum and nursing science prerequisites such as the listed courses, each with a grade of C or better, with a minimum prerequisite GPA of 3.0 and a minimum Nursing Science GPA of 3.0. The HESI A2 admissions assessment is required with at least 75 percent in each required section, admission is offered three times a year, and second-choice majors are not considered. Admission is competitive and meeting minimum requirements does not guarantee admission. Checked against official sources on 2027-01-01.","Introductory Biology I or Zoology (BIOL 111 or BIOL 107 equivalent)","Introduction to Psychology (PBSI 107 equivalent)","Lifespan Development (PBSI 225 equivalent)","Chemistry with lab (CHEM 106/116, CHEM 107/117, CHEM 119, or CHEM 120 equivalent)","Integrated Human Anatomy and Physiology I (BIOL 319 equivalent)","Integrated Human Anatomy and Physiology II (BIOL 320 equivalent)","Microbiology (BIOL 206, BIOL 351, or VTPB 405 equivalent)","Nutrition for Health and Health Care (NUTR 222 equivalent)","Contemporary Moral Issues or Introduction to Philosophy (PHIL 111 or PHIL 251 equivalent)"],"recommendedCourses":["Elementary Statistical Inference (STAT 201 equivalent, recommended for the mathematics requirement)"],"source":"https://catalog.tamu.edu/undergraduate/nursing/bsn/","sources":["https://catalog.tamu.edu/undergraduate/nursing/bsn/","https://www.tamu.edu/admissions/how-to-apply/apply-as-transfer.html","https://admissions.tamu.edu/resources/future-students/transfer-students.html"]},
  "texas-a-m-6e734225-international-relations-genuine": {"requiredCourses":["Transfer condition — Texas A&M does not offer an undergraduate major named International Relations; the official counterpart is International Affairs (B.A.) in the Bush School of Government and Public Service, which is separate from Global Studies (B.A.) in the College of Arts and Sciences. Texas A&M publishes a 2026-2027 Transfer Course Sheet for International Affairs, but its minimum GPA, credit-hour range, and required courses could not be confirmed from official sources in this verification, so this entry needs official confirmation before relying on it. The university-wide minimum is a 2.5 GPA on at least 24 graded transferable hours at the time of application, and meeting minimum requirements does not guarantee admission."],"recommendedCourses":[],"source":"https://bush.tamu.edu/academics/undergraduate/international-affairs/","sources":["https://bush.tamu.edu/academics/undergraduate/international-affairs/","https://www.tamu.edu/admissions/how-to-apply/apply-as-transfer.html"],"verified":false},
  "texas-a-m-6e734225-philosophy-genuine": {"requiredCourses":["Transfer condition — Philosophy is offered in the College of Arts and Sciences and Texas A&M publishes a 2026-2027 Transfer Course Sheet for it, but the major-specific minimum GPA, credit-hour range, and required courses could not be confirmed from official sources in this verification, so this entry needs official confirmation before relying on it. The university-wide minimum is a 2.5 GPA on at least 24 graded transferable hours at the time of application, and meeting minimum requirements does not guarantee admission."],"recommendedCourses":[],"source":"https://admissions.tamu.edu/resources/future-students/transfer-students.html","sources":["https://admissions.tamu.edu/resources/future-students/transfer-students.html","https://www.tamu.edu/admissions/how-to-apply/apply-as-transfer.html"],"verified":false},
  // Virginia Tech majors verified 2027-01-02 (Admissions 2026-2027
  // Transfer Roadmaps, transfer requirements and catalog pages):
  // external transfers are admitted directly into the major; Roadmap
  // Required courses carry few to no exceptions. Technical
  // Communication, Construction Engineering & Management and Ocean
  // Engineering carry verified:false (current Roadmap unconfirmed).
  "virginia-tech-computer-science-ae606875": {"requiredCourses":["Transfer condition — Computer Science transfer applicants are admitted directly into the major, not through General Engineering, and must complete equivalents of Calculus I and II plus one of First-Year Writing I or II before transfer, with few to no exceptions, to be competitive for admission; a CLEP Calculus Exam score of 64 or higher can substitute for Calculus I. Virginia Tech publishes no minimum transfer GPA, but most competitive applicants present a cumulative GPA of 3.0 or higher, and strongly recommended courses such as Introduction to Software Design and Foundations of Engineering I and II strengthen an application without being required. Meeting minimum requirements does not guarantee admission. Checked against official sources on 2027-01-02.","Calculus of a Single Variable I (MATH 1225 equivalent)","Calculus of a Single Variable II (MATH 1226 equivalent)","First-Year Writing I or II (ENGL 1105 or ENGL 1106 equivalent)"],"recommendedCourses":["Introduction to Software Design (CS 1114 equivalent)","Foundations of Engineering I (ENGE 1215 equivalent)","Foundations of Engineering II (ENGE 1216 equivalent)","Introduction to Linear Algebra (MATH 2114 equivalent)","Introduction to Multivariable Calculus (MATH 2204 equivalent)","Two lab science courses chosen from Principles of Biology I with lab, General Chemistry I with lab, and Foundations of Physics I (BIOL 1105+1115, CHEM 1035+1045, or PHYS 2305 equivalent)","The remaining First-Year Writing course (ENGL 1105 or ENGL 1106 equivalent)"],"source":"https://www.vt.edu/content/dam/vt_edu/admissions/pr/2026-2027/college-of-engineering/COE%20-%20Computer%20Science.pdf","sources":["https://www.vt.edu/content/dam/vt_edu/admissions/pr/2026-2027/college-of-engineering/COE%20-%20Computer%20Science.pdf","https://www.vt.edu/admissions/transfer/requirements.html","https://www.vt.edu/admissions/transfer/available-majors.html","https://catalog.vt.edu/undergraduate/college-engineering"]},
  "virginia-tech-computer-engineering-527dfad0": {"requiredCourses":["Transfer condition — Computer Engineering transfer applicants are admitted directly into the major and must complete equivalents of Calculus I and II, Foundations of Physics I, one of First-Year Writing I or II, and one of Multivariable Calculus or Differential Equations before transfer, with few to no exceptions, to be competitive for admission; a CLEP Calculus Exam score of 64 or higher can substitute for Calculus I. Virginia Tech publishes no minimum transfer GPA, but most competitive applicants present a cumulative GPA of 3.0 or higher. Meeting minimum requirements does not guarantee admission. Checked against official sources on 2027-01-02.","Calculus of a Single Variable I (MATH 1225 equivalent)","Calculus of a Single Variable II (MATH 1226 equivalent)","Foundations of Physics I (PHYS 2305 equivalent)","First-Year Writing I or II (ENGL 1105 or ENGL 1106 equivalent)","Introduction to Multivariable Calculus or Introduction to Differential Equations (MATH 2204 or MATH 2214 equivalent)"],"recommendedCourses":["Introduction to ECE Concepts (ECE 1004 equivalent)","Circuits and Devices (ECE 2024 equivalent)","Computational Engineering (ECE 2514 equivalent)","Fundamentals of Digital Systems (ECE 2544 equivalent)","Foundations of Engineering I (ENGE 1215 equivalent)","Foundations of Engineering II (ENGE 1216 equivalent)","Introduction to Linear Algebra (MATH 2114 equivalent)","Foundations of Physics II (PHYS 2306 equivalent)","The remaining course from Introduction to Multivariable Calculus and Introduction to Differential Equations (MATH 2204 or MATH 2214 equivalent)","The remaining First-Year Writing course (ENGL 1105 or ENGL 1106 equivalent)"],"source":"https://www.vt.edu/content/dam/vt_edu/admissions/pr/2026-2027/college-of-engineering/COE%20-%20Computer%20Engineering.pdf","sources":["https://www.vt.edu/content/dam/vt_edu/admissions/pr/2026-2027/college-of-engineering/COE%20-%20Computer%20Engineering.pdf","https://www.vt.edu/admissions/transfer/requirements.html","https://www.vt.edu/admissions/transfer/available-majors.html","https://catalog.vt.edu/undergraduate/college-engineering"]},
  "virginia-tech-electrical-engineering-ef243bbd": {"requiredCourses":["Transfer condition — Electrical Engineering transfer applicants are admitted directly into the major and must complete equivalents of Calculus I and II, Foundations of Physics I, one of First-Year Writing I or II, and one of Multivariable Calculus or Differential Equations before transfer, with few to no exceptions, to be competitive for admission; a CLEP Calculus Exam score of 64 or higher can substitute for Calculus I. Virginia Tech publishes no minimum transfer GPA, but most competitive applicants present a cumulative GPA of 3.0 or higher. Meeting minimum requirements does not guarantee admission. Checked against official sources on 2027-01-02.","Calculus of a Single Variable I (MATH 1225 equivalent)","Calculus of a Single Variable II (MATH 1226 equivalent)","Foundations of Physics I (PHYS 2305 equivalent)","First-Year Writing I or II (ENGL 1105 or ENGL 1106 equivalent)","Introduction to Multivariable Calculus or Introduction to Differential Equations (MATH 2204 or MATH 2214 equivalent)"],"recommendedCourses":["Introduction to ECE Concepts (ECE 1004 equivalent)","Circuits and Devices (ECE 2024 equivalent)","Computational Engineering (ECE 2514 equivalent)","Fundamentals of Digital Systems (ECE 2544 equivalent)","Foundations of Engineering I (ENGE 1215 equivalent)","Foundations of Engineering II (ENGE 1216 equivalent)","Introduction to Linear Algebra (MATH 2114 equivalent)","Foundations of Physics II (PHYS 2306 equivalent)","The remaining course from Introduction to Multivariable Calculus and Introduction to Differential Equations (MATH 2204 or MATH 2214 equivalent)","The remaining First-Year Writing course (ENGL 1105 or ENGL 1106 equivalent)"],"source":"https://www.vt.edu/content/dam/vt_edu/admissions/pr/2026-2027/college-of-engineering/COE%20-%20Electrical%20Engineering.pdf","sources":["https://www.vt.edu/content/dam/vt_edu/admissions/pr/2026-2027/college-of-engineering/COE%20-%20Electrical%20Engineering.pdf","https://www.vt.edu/admissions/transfer/requirements.html","https://www.vt.edu/admissions/transfer/available-majors.html","https://catalog.vt.edu/undergraduate/college-engineering"]},
  "virginia-tech-mechanical-engineering-1fea438d": {"requiredCourses":["Transfer condition — Mechanical Engineering transfer applicants are admitted directly into the major and must complete equivalents of Calculus I and II, one of First-Year Writing I or II, and one of Multivariable Calculus or Differential Equations before transfer, with few to no exceptions, to be competitive for admission; a CLEP Calculus Exam score of 64 or higher can substitute for Calculus I. Virginia Tech publishes no minimum transfer GPA, but most competitive applicants present a cumulative GPA of 3.0 or higher, and Foundations of Physics I and II are strongly recommended rather than required. Meeting minimum requirements does not guarantee admission. Checked against official sources on 2027-01-02.","Calculus of a Single Variable I (MATH 1225 equivalent)","Calculus of a Single Variable II (MATH 1226 equivalent)","First-Year Writing I or II (ENGL 1105 or ENGL 1106 equivalent)","Introduction to Multivariable Calculus or Introduction to Differential Equations (MATH 2204 or MATH 2214 equivalent)"],"recommendedCourses":["Foundations of Engineering I (ENGE 1215 equivalent)","Foundations of Engineering II (ENGE 1216 equivalent)","Introduction to Linear Algebra (MATH 2114 equivalent)","Foundations of Physics I (PHYS 2305 equivalent)","Foundations of Physics II (PHYS 2306 equivalent)","The remaining course from Introduction to Multivariable Calculus and Introduction to Differential Equations (MATH 2204 or MATH 2214 equivalent)","General Chemistry I with lab (CHEM 1035+1045 equivalent)","The remaining First-Year Writing course (ENGL 1105 or ENGL 1106 equivalent)"],"source":"https://www.vt.edu/content/dam/vt_edu/admissions/pr/2026-2027/college-of-engineering/COE%20-%20Mechanical%20Engineering.pdf","sources":["https://www.vt.edu/content/dam/vt_edu/admissions/pr/2026-2027/college-of-engineering/COE%20-%20Mechanical%20Engineering.pdf","https://www.vt.edu/admissions/transfer/requirements.html","https://www.vt.edu/admissions/transfer/available-majors.html","https://catalog.vt.edu/undergraduate/college-engineering"]},
  "virginia-tech-chemical-engineering-7b07a109": {"requiredCourses":["Transfer condition — Chemical Engineering transfer applicants are admitted directly into the major and must complete equivalents of Calculus I and II, General Chemistry I and II with labs, and one of First-Year Writing I or II before transfer, with few to no exceptions, to be competitive for admission; a CLEP Calculus Exam score of 64 or higher can substitute for Calculus I. Virginia Tech publishes no minimum transfer GPA, but most competitive applicants present a cumulative GPA of 3.0 or higher. Meeting minimum requirements does not guarantee admission. Checked against official sources on 2027-01-02.","Calculus of a Single Variable I (MATH 1225 equivalent)","Calculus of a Single Variable II (MATH 1226 equivalent)","General Chemistry I with lab (CHEM 1035+1045 equivalent)","General Chemistry II with lab (CHEM 1036+1046 equivalent)","First-Year Writing I or II (ENGL 1105 or ENGL 1106 equivalent)"],"recommendedCourses":["Foundations of Engineering I (ENGE 1215 equivalent)","Foundations of Engineering II (ENGE 1216 equivalent)","Introduction to Linear Algebra (MATH 2114 equivalent)","Introduction to Multivariable Calculus (MATH 2204 equivalent)","Introduction to Differential Equations (MATH 2214 equivalent)","Foundations of Physics I (PHYS 2305 equivalent)","Foundations of Physics II (PHYS 2306 equivalent)","The remaining First-Year Writing course (ENGL 1105 or ENGL 1106 equivalent)"],"source":"https://vt.edu/content/dam/vt_edu/admissions/pr/2026-2027/college-of-engineering/COE%20-%20Chemical%20Engineering.pdf","sources":["https://vt.edu/content/dam/vt_edu/admissions/pr/2026-2027/college-of-engineering/COE%20-%20Chemical%20Engineering.pdf","https://www.vt.edu/admissions/transfer/requirements.html","https://www.vt.edu/admissions/transfer/available-majors.html","https://catalog.vt.edu/undergraduate/college-engineering"]},
  "virginia-tech-civil-engineering-721c66fa": {"requiredCourses":["Transfer condition — Civil Engineering transfer applicants are admitted directly into the major and must complete equivalents of Calculus I and II plus one of First-Year Writing I or II before transfer, with few to no exceptions, to be competitive for admission; a CLEP Calculus Exam score of 64 or higher can substitute for Calculus I. Virginia Tech publishes no minimum transfer GPA, but most competitive applicants present a cumulative GPA of 3.0 or higher, and General Chemistry I with lab and Foundations of Physics I are strongly recommended rather than required. Meeting minimum requirements does not guarantee admission. Checked against official sources on 2027-01-02.","Calculus of a Single Variable I (MATH 1225 equivalent)","Calculus of a Single Variable II (MATH 1226 equivalent)","First-Year Writing I or II (ENGL 1105 or ENGL 1106 equivalent)"],"recommendedCourses":["General Chemistry I with lab (CHEM 1035+1045 equivalent)","Foundations of Engineering I (ENGE 1215 equivalent)","Foundations of Engineering II (ENGE 1216 equivalent)","Introduction to Linear Algebra (MATH 2114 equivalent)","Introduction to Multivariable Calculus (MATH 2204 equivalent)","Foundations of Physics I (PHYS 2305 equivalent)","Introduction to Differential Equations (MATH 2214 equivalent)","Foundations of Physics II (PHYS 2306 equivalent)","The remaining First-Year Writing course (ENGL 1105 or ENGL 1106 equivalent)"],"source":"https://www.vt.edu/content/dam/vt_edu/admissions/pr/2026-2027/college-of-engineering/COE%20-%20Civil%20Engineering.pdf","sources":["https://www.vt.edu/content/dam/vt_edu/admissions/pr/2026-2027/college-of-engineering/COE%20-%20Civil%20Engineering.pdf","https://www.vt.edu/admissions/transfer/requirements.html","https://www.vt.edu/admissions/transfer/available-majors.html","https://catalog.vt.edu/undergraduate/college-engineering"]},
  "virginia-tech-biomedical-engineering-9907a5cd": {"requiredCourses":["Transfer condition — Biomedical Engineering transfer applicants are admitted directly into the major and must complete equivalents of Calculus I and II, one of First-Year Writing I or II, and one of Multivariable Calculus or Differential Equations before transfer, with few to no exceptions, to be competitive for admission; a CLEP Calculus Exam score of 64 or higher can substitute for Calculus I. Virginia Tech publishes no minimum transfer GPA, but most competitive applicants present a cumulative GPA of 3.0 or higher. Meeting minimum requirements does not guarantee admission. Checked against official sources on 2027-01-02.","Calculus of a Single Variable I (MATH 1225 equivalent)","Calculus of a Single Variable II (MATH 1226 equivalent)","First-Year Writing I or II (ENGL 1105 or ENGL 1106 equivalent)","Introduction to Multivariable Calculus or Introduction to Differential Equations (MATH 2204 or MATH 2214 equivalent)"],"recommendedCourses":["Foundations of Engineering I (ENGE 1215 equivalent)","Foundations of Engineering II (ENGE 1216 equivalent)","Introduction to Linear Algebra (MATH 2114 equivalent)","Foundations of Physics I (PHYS 2305 equivalent)","The remaining course from Introduction to Multivariable Calculus and Introduction to Differential Equations (MATH 2204 or MATH 2214 equivalent)","Principles of Biology I (BIOL 1105 equivalent)","General Chemistry I with lab (CHEM 1035+1045 equivalent)","Foundations of Physics II (PHYS 2306 equivalent)","The remaining First-Year Writing course (ENGL 1105 or ENGL 1106 equivalent)"],"source":"https://www.vt.edu/content/dam/vt_edu/admissions/pr/2026-2027/college-of-engineering/COE%20-%20Biomedical.pdf","sources":["https://www.vt.edu/content/dam/vt_edu/admissions/pr/2026-2027/college-of-engineering/COE%20-%20Biomedical.pdf","https://www.vt.edu/admissions/transfer/requirements.html","https://www.vt.edu/admissions/transfer/available-majors.html","https://catalog.vt.edu/undergraduate/college-engineering"]},
  "virginia-tech-aerospace-engineering-9756c2c4": {"requiredCourses":["Transfer condition — Aerospace Engineering transfer applicants are admitted directly into the major and must complete equivalents of Calculus I and II, Foundations of Physics I, one of First-Year Writing I or II, and one of Multivariable Calculus or Differential Equations before transfer, with few to no exceptions, to be competitive for admission; a CLEP Calculus Exam score of 64 or higher can substitute for Calculus I. Virginia Tech publishes no minimum transfer GPA, but most competitive applicants present a cumulative GPA of 3.0 or higher. Meeting minimum requirements does not guarantee admission. Checked against official sources on 2027-01-02.","Calculus of a Single Variable I (MATH 1225 equivalent)","Calculus of a Single Variable II (MATH 1226 equivalent)","Foundations of Physics I (PHYS 2305 equivalent)","First-Year Writing I or II (ENGL 1105 or ENGL 1106 equivalent)","Introduction to Multivariable Calculus or Introduction to Differential Equations (MATH 2204 or MATH 2214 equivalent)"],"recommendedCourses":["Introduction to Programming in C, Introduction to Programming in Python, or Introduction to Software Design (CS 1044, CS 1064, or CS 1114 equivalent)","Foundations of Engineering I (ENGE 1215 equivalent)","Foundations of Engineering II (ENGE 1216 equivalent)","Introduction to Linear Algebra (MATH 2114 equivalent)","Foundations of Physics II (PHYS 2306 equivalent)","The remaining course from Introduction to Multivariable Calculus and Introduction to Differential Equations (MATH 2204 or MATH 2214 equivalent)","General Chemistry I with lab (CHEM 1035+1045 equivalent)","The remaining First-Year Writing course (ENGL 1105 or ENGL 1106 equivalent)"],"source":"https://www.vt.edu/content/dam/vt_edu/admissions/pr/2026-2027/college-of-engineering/COE%20-%20Aerospace.pdf","sources":["https://www.vt.edu/content/dam/vt_edu/admissions/pr/2026-2027/college-of-engineering/COE%20-%20Aerospace.pdf","https://www.vt.edu/admissions/transfer/requirements.html","https://www.vt.edu/admissions/transfer/available-majors.html","https://catalog.vt.edu/undergraduate/college-engineering"]},
  "virginia-tech-materials-science-engineering-81120125": {"requiredCourses":["Transfer condition — Materials Science and Engineering transfer applicants are admitted directly into the major and must complete equivalents of Calculus I and II plus one of First-Year Writing I or II before transfer, with few to no exceptions, to be competitive for admission; a CLEP Calculus Exam score of 64 or higher can substitute for Calculus I. Virginia Tech publishes no minimum transfer GPA, but most competitive applicants present a cumulative GPA of 3.0 or higher. Meeting minimum requirements does not guarantee admission. Checked against official sources on 2027-01-02.","Calculus of a Single Variable I (MATH 1225 equivalent)","Calculus of a Single Variable II (MATH 1226 equivalent)","First-Year Writing I or II (ENGL 1105 or ENGL 1106 equivalent)"],"recommendedCourses":["Foundations of Engineering I (ENGE 1215 equivalent)","Foundations of Engineering II (ENGE 1216 equivalent)","Introduction to Linear Algebra (MATH 2114 equivalent)","Introduction to Multivariable Calculus (MATH 2204 equivalent)","Foundations of Physics I (PHYS 2305 equivalent)","General Chemistry I with lab (CHEM 1035+1045 equivalent)","General Chemistry II (CHEM 1036 equivalent)","Introduction to Differential Equations (MATH 2214 equivalent)","Foundations of Physics II (PHYS 2306 equivalent)","The remaining First-Year Writing course (ENGL 1105 or ENGL 1106 equivalent)"],"source":"https://www.vt.edu/content/dam/vt_edu/admissions/pr/2026-2027/college-of-engineering/COE%20-%20Materials%20Science%20and%20Engineering.pdf","sources":["https://www.vt.edu/content/dam/vt_edu/admissions/pr/2026-2027/college-of-engineering/COE%20-%20Materials%20Science%20and%20Engineering.pdf","https://www.vt.edu/admissions/transfer/requirements.html","https://www.vt.edu/admissions/transfer/available-majors.html","https://catalog.vt.edu/undergraduate/college-engineering"]},
  "virginia-tech-d6de387d-physics-genuine": {"requiredCourses":["Transfer condition — Physics transfer applicants must complete equivalents of Calculus I and II plus a full two-course sequence in either Foundations of Physics I and II or General Chemistry I and II with labs before transfer, with few to no exceptions, to be competitive for admission. Virginia Tech publishes no minimum transfer GPA, but most competitive applicants present a cumulative GPA of 3.0 or higher, and Linear Algebra and both First-Year Writing courses are strongly recommended. Meeting minimum requirements does not guarantee admission. Checked against official sources on 2027-01-02.","Calculus of a Single Variable I (MATH 1225 equivalent)","Calculus of a Single Variable II (MATH 1226 equivalent)","Foundations of Physics I and II, or General Chemistry I and II with labs (PHYS 2305+2306 or CHEM 1035+1045 and CHEM 1036+1046 equivalent)"],"recommendedCourses":["Introduction to Linear Algebra (MATH 2114 equivalent)","First-Year Writing I (ENGL 1105 equivalent)","First-Year Writing II (ENGL 1106 equivalent)"],"source":"https://www.vt.edu/content/dam/vt_edu/admissions/pr/2026-2027/college-of-science/COS%20-%20Physics.pdf","sources":["https://www.vt.edu/content/dam/vt_edu/admissions/pr/2026-2027/college-of-science/COS%20-%20Physics.pdf","https://www.vt.edu/admissions/transfer/requirements.html","https://www.vt.edu/admissions/transfer/available-majors.html"]},
  "virginia-tech-d6de387d-chemistry-genuine": {"requiredCourses":["Transfer condition — Chemistry is offered as both a B.A. and a B.S., and transfer applicants to either degree must complete an equivalent of General Chemistry I with lab before transfer, with few to no exceptions, to be competitive for admission; the B.S. additionally requires Calculus of a Single Variable I, while the B.A. requires Elementary Calculus I or Calculus of a Single Variable I. Virginia Tech publishes no minimum transfer GPA, but most competitive applicants present a cumulative GPA of 3.0 or higher, and General Chemistry II with lab and both First-Year Writing courses are strongly recommended. Meeting minimum requirements does not guarantee admission. Checked against official sources on 2027-01-02.","General Chemistry I with lab (CHEM 1035+1045 equivalent)","Calculus of a Single Variable I (MATH 1225 equivalent; required for the B.S., while the B.A. accepts MATH 1025 or 1225)"],"recommendedCourses":["General Chemistry II with lab (CHEM 1036+1046 equivalent)","First-Year Writing I (ENGL 1105 equivalent)","First-Year Writing II (ENGL 1106 equivalent)","Elementary Calculus II or Calculus of a Single Variable II (MATH 1026 or MATH 1226 equivalent)","Principles of Biology I with lab (BIOL 1105+1115 equivalent)","Principles of Biology II with lab (BIOL 1106+1116 equivalent)"],"source":"https://www.vt.edu/content/dam/vt_edu/admissions/pr/2026-2027/college-of-science/COS%20-%20Chemistry.pdf","sources":["https://www.vt.edu/content/dam/vt_edu/admissions/pr/2026-2027/college-of-science/COS%20-%20Chemistry.pdf","https://www.vt.edu/admissions/transfer/requirements.html","https://www.vt.edu/admissions/transfer/available-majors.html"]},
  "virginia-tech-d6de387d-economics-genuine": {"requiredCourses":["Transfer condition — Economics transfer applicants must complete an equivalent of Calculus of a Single Variable I or Elementary Calculus I before transfer, with few to no exceptions, to be competitive for admission, with Calculus of a Single Variable I preferred. Virginia Tech publishes no minimum transfer GPA, but most competitive applicants present a cumulative GPA of 3.0 or higher, and two semesters of lab science, the second calculus course, and both First-Year Writing courses are strongly recommended. Meeting minimum requirements does not guarantee admission. Checked against official sources on 2027-01-02.","Calculus of a Single Variable I or Elementary Calculus I (MATH 1225 or MATH 1025 equivalent)"],"recommendedCourses":["Two semesters of a transferable lab science (astronomy, biology, chemistry, geology, or physics)","Calculus of a Single Variable II or Elementary Calculus II (MATH 1226 or MATH 1026 equivalent)","First-Year Writing I (ENGL 1105 equivalent)","First-Year Writing II (ENGL 1106 equivalent)"],"source":"https://www.vt.edu/content/dam/vt_edu/admissions/pr/2026-2027/college-of-science/COS%20-%20Economics.pdf","sources":["https://www.vt.edu/content/dam/vt_edu/admissions/pr/2026-2027/college-of-science/COS%20-%20Economics.pdf","https://www.vt.edu/admissions/transfer/requirements.html","https://www.vt.edu/admissions/transfer/available-majors.html"]},
  "virginia-tech-d6de387d-technical-communication-genuine": {"requiredCourses":["Transfer condition — the official major name is Technical and Scientific Communication, a Bachelor of Arts in English, and it is open to transfer applicants, but its major-specific required courses could not be confirmed from official sources in this verification, so this entry needs official confirmation before relying on it. Virginia Tech publishes no minimum transfer GPA, but most competitive applicants present a cumulative GPA of 3.0 or higher. Meeting minimum requirements does not guarantee admission."],"recommendedCourses":[],"source":"https://catalog.vt.edu/undergraduate/liberal-arts-human-sciences/english/technical-scientific-communication-ba/","sources":["https://catalog.vt.edu/undergraduate/liberal-arts-human-sciences/english/technical-scientific-communication-ba/","https://www.vt.edu/admissions/transfer/requirements.html","https://www.vt.edu/admissions/transfer/available-majors.html"],"verified":false},
  "virginia-tech-biological-systems-engineering-8c90d46f": {"requiredCourses":["Transfer condition — Biological Systems Engineering transfer applicants are admitted directly into the major and must complete equivalents of Calculus I and II plus one of First-Year Writing I or II before transfer, with few to no exceptions, to be competitive for admission; a CLEP Calculus Exam score of 64 or higher can substitute for Calculus I. Virginia Tech publishes no minimum transfer GPA, but most competitive applicants present a cumulative GPA of 3.0 or higher. Meeting minimum requirements does not guarantee admission. Checked against official sources on 2027-01-02.","Calculus of a Single Variable I (MATH 1225 equivalent)","Calculus of a Single Variable II (MATH 1226 equivalent)","First-Year Writing I or II (ENGL 1105 or ENGL 1106 equivalent)"],"recommendedCourses":["Foundations of Engineering I (ENGE 1215 equivalent)","Foundations of Engineering II (ENGE 1216 equivalent)","Introduction to Linear Algebra (MATH 2114 equivalent)","Introduction to Multivariable Calculus (MATH 2204 equivalent)","Foundations of Physics I (PHYS 2305 equivalent)","Principles of Biology I (BIOL 1105 equivalent)","Principles of Biology II (BIOL 1106 equivalent)","General Chemistry I with lab (CHEM 1035+1045 equivalent)","General Chemistry II (CHEM 1036 equivalent)","Introduction to Differential Equations (MATH 2214 equivalent)","Foundations of Physics II (PHYS 2306 equivalent)","The remaining First-Year Writing course (ENGL 1105 or ENGL 1106 equivalent)"],"source":"https://www.vt.edu/content/dam/vt_edu/admissions/pr/2026-2027/college-of-engineering/COE%20-%20Biological%20Systems.pdf","sources":["https://www.vt.edu/content/dam/vt_edu/admissions/pr/2026-2027/college-of-engineering/COE%20-%20Biological%20Systems.pdf","https://www.vt.edu/admissions/transfer/requirements.html","https://www.vt.edu/admissions/transfer/available-majors.html","https://catalog.vt.edu/undergraduate/college-engineering"]},
  "virginia-tech-building-construction-da7c2219": {"requiredCourses":["Transfer condition — Building Construction publishes no required transfer courses; it is the College of Engineering's only non-restricted major, and transfer applicants are admitted directly into it. Elementary Calculus I or Calculus of a Single Variable I (or a CLEP Calculus Exam score of 50 or higher) and both First-Year Writing courses are strongly recommended. Virginia Tech publishes no minimum transfer GPA, but most competitive applicants present a cumulative GPA of 3.0 or higher. Meeting minimum requirements does not guarantee admission. Checked against official sources on 2027-01-02."],"recommendedCourses":["Elementary Calculus I or Calculus of a Single Variable I (MATH 1025 or MATH 1225 equivalent)","First-Year Writing I (ENGL 1105 equivalent)","First-Year Writing II (ENGL 1106 equivalent)","Physics with lab (PHYS 2205+2215 equivalent)","Earth Science: Our Past, Present, and Future (GEOS 1004 equivalent)","Principles of Economics, microeconomics (ECON 2005 equivalent)","Principles of Economics, macroeconomics (ECON 2006 equivalent)"],"source":"https://www.vt.edu/content/dam/vt_edu/admissions/pr/2026-2027/college-of-engineering/COE%20-%20Building%20Construction.pdf","sources":["https://www.vt.edu/content/dam/vt_edu/admissions/pr/2026-2027/college-of-engineering/COE%20-%20Building%20Construction.pdf","https://www.vt.edu/admissions/transfer/requirements.html","https://www.vt.edu/admissions/transfer/available-majors.html","https://catalog.vt.edu/undergraduate/college-engineering","https://eng.vt.edu/undergraduate/resources-support/change-of-major.html"]},
  "virginia-tech-construction-engineering-management-009f2d54": {"requiredCourses":["Transfer condition — Construction Engineering and Management is a Bachelor of Science in the College of Engineering, transfer applicants are admitted directly into the major, and it is open for spring, summer, and fall entry, but its major-specific required courses could not be confirmed from official sources in this verification, so this entry needs official confirmation before relying on it. Virginia Tech publishes no minimum transfer GPA, but most competitive applicants present a cumulative GPA of 3.0 or higher. Meeting minimum requirements does not guarantee admission."],"recommendedCourses":[],"source":"https://www.vt.edu/admissions/transfer/available-majors.html","sources":["https://www.vt.edu/admissions/transfer/available-majors.html","https://www.vt.edu/admissions/transfer/requirements.html","https://catalog.vt.edu/undergraduate/college-engineering"],"verified":false},
  "virginia-tech-industrial-systems-engineering-24bb7021": {"requiredCourses":["Transfer condition — the official major name is Industrial and Systems Engineering; transfer applicants are admitted directly into the major and must complete equivalents of Calculus I and II plus one of First-Year Writing I or II before transfer, with few to no exceptions, to be competitive for admission, and a CLEP Calculus Exam score of 64 or higher can substitute for Calculus I. Virginia Tech publishes no minimum transfer GPA, but most competitive applicants present a cumulative GPA of 3.0 or higher. Meeting minimum requirements does not guarantee admission. Checked against official sources on 2027-01-02.","Calculus of a Single Variable I (MATH 1225 equivalent)","Calculus of a Single Variable II (MATH 1226 equivalent)","First-Year Writing I or II (ENGL 1105 or ENGL 1106 equivalent)"],"recommendedCourses":["Introduction to Programming in C, Introduction to Programming in Python, or Introduction to Software Design (CS 1044, CS 1064, or CS 1114 equivalent)","Foundations of Engineering I (ENGE 1215 equivalent)","Foundations of Engineering II (ENGE 1216 equivalent)","Introduction to Linear Algebra (MATH 2114 equivalent)","Introduction to Multivariable Calculus (MATH 2204 equivalent)","Introduction to Differential Equations (MATH 2214 equivalent)","Engineering Economy (ISE 2014 equivalent)","Foundations of Physics I (PHYS 2305 equivalent)","Foundations of Physics II (PHYS 2306 equivalent)","The remaining First-Year Writing course (ENGL 1105 or ENGL 1106 equivalent)"],"source":"https://www.vt.edu/content/dam/vt_edu/admissions/pr/2026-2027/college-of-engineering/COE%20-%20Industrial%20and%20Systems.pdf","sources":["https://www.vt.edu/content/dam/vt_edu/admissions/pr/2026-2027/college-of-engineering/COE%20-%20Industrial%20and%20Systems.pdf","https://www.vt.edu/admissions/transfer/requirements.html","https://www.vt.edu/admissions/transfer/available-majors.html","https://catalog.vt.edu/undergraduate/college-engineering"]},
  "virginia-tech-mining-engineering-516b398e": {"requiredCourses":["Transfer condition — Mining Engineering transfer applicants are admitted directly into the major and must complete equivalents of Calculus I and II plus one of First-Year Writing I or II before transfer, with few to no exceptions, to be competitive for admission; a CLEP Calculus Exam score of 64 or higher can substitute for Calculus I, and fall entry is recommended. Virginia Tech publishes no minimum transfer GPA, but most competitive applicants present a cumulative GPA of 3.0 or higher. Meeting minimum requirements does not guarantee admission. Checked against official sources on 2027-01-02.","Calculus of a Single Variable I (MATH 1225 equivalent)","Calculus of a Single Variable II (MATH 1226 equivalent)","First-Year Writing I or II (ENGL 1105 or ENGL 1106 equivalent)"],"recommendedCourses":["Foundations of Engineering I (ENGE 1215 equivalent)","Foundations of Engineering II (ENGE 1216 equivalent)","Introduction to Linear Algebra (MATH 2114 equivalent)","Introduction to Multivariable Calculus (MATH 2204 equivalent)","General Chemistry I with lab (CHEM 1035+1045 equivalent)","Introduction to Differential Equations (MATH 2214 equivalent)","Foundations of Physics I (PHYS 2305 equivalent)","The remaining First-Year Writing course (ENGL 1105 or ENGL 1106 equivalent)"],"source":"https://www.vt.edu/content/dam/vt_edu/admissions/pr/2026-2027/college-of-engineering/COE%20-%20Mining%20Engineering.pdf","sources":["https://www.vt.edu/content/dam/vt_edu/admissions/pr/2026-2027/college-of-engineering/COE%20-%20Mining%20Engineering.pdf","https://www.vt.edu/admissions/transfer/requirements.html","https://www.vt.edu/admissions/transfer/available-majors.html","https://catalog.vt.edu/undergraduate/college-engineering"]},
  "virginia-tech-ocean-engineering-bsaoe-c9f94e8a": {"requiredCourses":["Transfer condition — Ocean Engineering is a major within the Bachelor of Science in Aerospace and Ocean Engineering, transfer applicants are admitted directly into the major, and entry is open for summer and fall only, with fall entry recommended; its major-specific required courses could not be confirmed from official sources in this verification, so this entry needs official confirmation before relying on it. Virginia Tech publishes no minimum transfer GPA, but most competitive applicants present a cumulative GPA of 3.0 or higher. Meeting minimum requirements does not guarantee admission."],"recommendedCourses":[],"source":"https://www.vt.edu/admissions/transfer/available-majors.html","sources":["https://www.vt.edu/admissions/transfer/available-majors.html","https://www.vt.edu/admissions/transfer/requirements.html","https://catalog.vt.edu/undergraduate/college-engineering"],"verified":false},
  // Penn State majors verified 2027-01-02 (College of Engineering
  // entrance-to-major table, Undergraduate Bulletin, transfer
  // eligibility page): college admission plus entrance-to-major;
  // entrance courses are recommended, not admission requirements.
  // Non-engineering majors carry verified:false until their major
  // transfer prerequisites are confirmed in the majors listing.
  "penn-state-computer-engineering-7078e025": {"requiredCourses":["Transfer condition — direct transfer into this enrollment-controlled major at University Park is not available: University Park transfer requires at least four semesters of full-time college coursework, while applicants with more than two semesters may apply only for a non-enrollment-controlled major, so the pre-major route runs through admission to another Penn State campus followed by transition. University Park transfer requires at least four semesters of full-time college coursework and a 2.5 minimum GPA; College of Engineering pre-major transfer (18+ credits, no more than two full-time semesters) requires a 3.00 GPA and at least 4 credits of college calculus with a C or better. This is an enrollment-controlled major, so applicants with more than two full-time semesters elsewhere cannot apply directly into it; the pre-major route is limited to applicants with no more than two full-time semesters. Entrance to the major after admission requires 12-25 graded Penn State credits, the listed entrance courses with a C or better, and a 3.20 cumulative GPA; those entrance courses are shown as recommended preparation, not as direct transfer admission requirements. Checked against official sources on 2027-01-02.","College calculus, at least 4 credits (C or better)"],"recommendedCourses":["General Chemistry I (CHEM 110 equivalent)","Introduction to Computer Programming I","Calculus I (MATH 140 equivalent)","Calculus II","Physics I (calculus-based, with lab)"],"source":"https://advising.engr.psu.edu/advising/entrance-to-major/transfer-summer-2020-or-later.aspx","sources":["https://advising.engr.psu.edu/advising/entrance-to-major/transfer-summer-2020-or-later.aspx","https://www.psu.edu/resources/transfer-students/eligibility"]},
  "penn-state-electrical-engineering-be282469": {"requiredCourses":["Transfer condition — direct transfer to University Park requires at least four semesters of full-time college coursework and a minimum 2.5 GPA. University Park transfer requires at least four semesters of full-time college coursework and a 2.5 minimum GPA; College of Engineering pre-major transfer (18+ credits, no more than two full-time semesters) requires a 3.00 GPA and at least 4 credits of college calculus with a C or better. Applicants with more than two full-time semesters elsewhere may apply directly to this non-enrollment-controlled major with a 2.6 GPA and at least 4 credits of college calculus (C or better). Entrance to the major after admission requires 12-25 graded Penn State credits, the listed entrance courses with a C or better, and a 2.60 cumulative GPA; those entrance courses are shown as recommended preparation, not as direct transfer admission requirements. Checked against official sources on 2027-01-02.","College calculus, at least 4 credits (C or better)"],"recommendedCourses":["General Chemistry I (CHEM 110 equivalent)","Introduction to Computer Programming I or Cornerstone Engineering Design (CMPSC 121/131 or EDSGN 100 equivalent)","Calculus I (MATH 140 equivalent)","Calculus II","Physics I (calculus-based, with lab)"],"source":"https://advising.engr.psu.edu/advising/entrance-to-major/transfer-summer-2020-or-later.aspx","sources":["https://advising.engr.psu.edu/advising/entrance-to-major/transfer-summer-2020-or-later.aspx","https://www.psu.edu/resources/transfer-students/eligibility"]},
  "penn-state-civil-engineering-b11b97ae": {"requiredCourses":["Transfer condition — direct transfer to University Park requires at least four semesters of full-time college coursework and a minimum 2.5 GPA. University Park transfer requires at least four semesters of full-time college coursework and a 2.5 minimum GPA; College of Engineering pre-major transfer (18+ credits, no more than two full-time semesters) requires a 3.00 GPA and at least 4 credits of college calculus with a C or better. Applicants with more than two full-time semesters elsewhere may apply directly to this non-enrollment-controlled major with a 2.6 GPA and at least 4 credits of college calculus (C or better). Entrance to the major after admission requires 12-25 graded Penn State credits, the listed entrance courses with a C or better, and a 2.60 cumulative GPA; those entrance courses are shown as recommended preparation, not as direct transfer admission requirements. Checked against official sources on 2027-01-02.","College calculus, at least 4 credits (C or better)"],"recommendedCourses":["General Chemistry I (CHEM 110 equivalent)","Calculus I (MATH 140 equivalent)","Calculus II","Physics I (calculus-based, with lab)","Cornerstone Engineering Design (EDSGN 100 equivalent)"],"source":"https://advising.engr.psu.edu/advising/entrance-to-major/transfer-summer-2020-or-later.aspx","sources":["https://advising.engr.psu.edu/advising/entrance-to-major/transfer-summer-2020-or-later.aspx","https://www.psu.edu/resources/transfer-students/eligibility"]},
  "penn-state-chemical-engineering-804917f3": {"requiredCourses":["Transfer condition — direct transfer to University Park requires at least four semesters of full-time college coursework and a minimum 2.5 GPA. University Park transfer requires at least four semesters of full-time college coursework and a 2.5 minimum GPA; College of Engineering pre-major transfer (18+ credits, no more than two full-time semesters) requires a 3.00 GPA and at least 4 credits of college calculus with a C or better. Applicants with more than two full-time semesters elsewhere may apply directly to this non-enrollment-controlled major with a 2.6 GPA and at least 4 credits of college calculus (C or better). Entrance to the major after admission requires 12-25 graded Penn State credits, the listed entrance courses with a C or better, and a 2.60 cumulative GPA; those entrance courses are shown as recommended preparation, not as direct transfer admission requirements. Checked against official sources on 2027-01-02.","College calculus, at least 4 credits (C or better)"],"recommendedCourses":["General Chemistry I (CHEM 110 equivalent)","Calculus I (MATH 140 equivalent)","Calculus II","Physics I (calculus-based, with lab)","Cornerstone Engineering Design (EDSGN 100 equivalent)"],"source":"https://advising.engr.psu.edu/advising/entrance-to-major/transfer-summer-2020-or-later.aspx","sources":["https://advising.engr.psu.edu/advising/entrance-to-major/transfer-summer-2020-or-later.aspx","https://www.psu.edu/resources/transfer-students/eligibility"]},
  "penn-state-biomedical-engineering-cb5d88e4": {"requiredCourses":["Transfer condition — direct transfer to University Park requires at least four semesters of full-time college coursework and a minimum 2.5 GPA. University Park transfer requires at least four semesters of full-time college coursework and a 2.5 minimum GPA; College of Engineering pre-major transfer (18+ credits, no more than two full-time semesters) requires a 3.00 GPA and at least 4 credits of college calculus with a C or better. Applicants with more than two full-time semesters elsewhere may apply directly to this non-enrollment-controlled major with a 2.6 GPA and at least 4 credits of college calculus (C or better). Entrance to the major after admission requires 12-25 graded Penn State credits, the listed entrance courses with a C or better, and a 2.60 cumulative GPA; those entrance courses are shown as recommended preparation, not as direct transfer admission requirements. Checked against official sources on 2027-01-02.","College calculus, at least 4 credits (C or better)"],"recommendedCourses":["General Chemistry I (CHEM 110 equivalent)","Calculus I (MATH 140 equivalent)","Calculus II","Physics I (calculus-based, with lab)","Cornerstone Engineering Design (EDSGN 100 equivalent)"],"source":"https://advising.engr.psu.edu/advising/entrance-to-major/transfer-summer-2020-or-later.aspx","sources":["https://advising.engr.psu.edu/advising/entrance-to-major/transfer-summer-2020-or-later.aspx","https://www.psu.edu/resources/transfer-students/eligibility"]},
  "penn-state-industrial-engineering-9e4506cb": {"requiredCourses":["Transfer condition — direct transfer to University Park requires at least four semesters of full-time college coursework and a minimum 2.5 GPA. University Park transfer requires at least four semesters of full-time college coursework and a 2.5 minimum GPA; College of Engineering pre-major transfer (18+ credits, no more than two full-time semesters) requires a 3.00 GPA and at least 4 credits of college calculus with a C or better. Applicants with more than two full-time semesters elsewhere may apply directly to this non-enrollment-controlled major with a 2.6 GPA and at least 4 credits of college calculus (C or better). Entrance to the major after admission requires 12-25 graded Penn State credits, the listed entrance courses with a C or better, and a 2.60 cumulative GPA; those entrance courses are shown as recommended preparation, not as direct transfer admission requirements. Checked against official sources on 2027-01-02.","College calculus, at least 4 credits (C or better)"],"recommendedCourses":["General Chemistry I (CHEM 110 equivalent)","Calculus I (MATH 140 equivalent)","Calculus II","Physics I (calculus-based, with lab)","Cornerstone Engineering Design (EDSGN 100 equivalent)"],"source":"https://advising.engr.psu.edu/advising/entrance-to-major/transfer-summer-2020-or-later.aspx","sources":["https://advising.engr.psu.edu/advising/entrance-to-major/transfer-summer-2020-or-later.aspx","https://www.psu.edu/resources/transfer-students/eligibility"]},
  "penn-state-aerospace-engineering-4a7cb960": {"requiredCourses":["Transfer condition — direct transfer into this enrollment-controlled major at University Park is not available: University Park transfer requires at least four semesters of full-time college coursework, while applicants with more than two semesters may apply only for a non-enrollment-controlled major, so the pre-major route runs through admission to another Penn State campus followed by transition. University Park transfer requires at least four semesters of full-time college coursework and a 2.5 minimum GPA; College of Engineering pre-major transfer (18+ credits, no more than two full-time semesters) requires a 3.00 GPA and at least 4 credits of college calculus with a C or better. This is an enrollment-controlled major, so applicants with more than two full-time semesters elsewhere cannot apply directly into it; the pre-major route is limited to applicants with no more than two full-time semesters. Entrance to the major after admission requires 12-25 graded Penn State credits, the listed entrance courses with a C or better, and a 3.20 cumulative GPA; those entrance courses are shown as recommended preparation, not as direct transfer admission requirements. Checked against official sources on 2027-01-02.","College calculus, at least 4 credits (C or better)"],"recommendedCourses":["General Chemistry I (CHEM 110 equivalent)","Calculus I (MATH 140 equivalent)","Calculus II","Physics I (calculus-based, with lab)","Cornerstone Engineering Design (EDSGN 100 equivalent)"],"source":"https://advising.engr.psu.edu/advising/entrance-to-major/transfer-summer-2020-or-later.aspx","sources":["https://advising.engr.psu.edu/advising/entrance-to-major/transfer-summer-2020-or-later.aspx","https://www.psu.edu/resources/transfer-students/eligibility"]},
  "penn-state-architectural-engineering-9b573ad6": {"requiredCourses":["Transfer condition — direct transfer to University Park requires at least four semesters of full-time college coursework and a minimum 2.5 GPA. University Park transfer requires at least four semesters of full-time college coursework and a 2.5 minimum GPA; College of Engineering pre-major transfer (18+ credits, no more than two full-time semesters) requires a 3.00 GPA and at least 4 credits of college calculus with a C or better. Applicants with more than two full-time semesters elsewhere may apply directly to this non-enrollment-controlled major with a 2.6 GPA and at least 4 credits of college calculus (C or better). Entrance to the major after admission requires 12-25 graded Penn State credits, the listed entrance courses with a C or better, and a 2.60 cumulative GPA; those entrance courses are shown as recommended preparation, not as direct transfer admission requirements. Checked against official sources on 2027-01-02.","College calculus, at least 4 credits (C or better)"],"recommendedCourses":["General Chemistry I (CHEM 110 equivalent)","Calculus I (MATH 140 equivalent)","Calculus II","Physics I (calculus-based, with lab)","Cornerstone Engineering Design (EDSGN 100 equivalent)"],"source":"https://advising.engr.psu.edu/advising/entrance-to-major/transfer-summer-2020-or-later.aspx","sources":["https://advising.engr.psu.edu/advising/entrance-to-major/transfer-summer-2020-or-later.aspx","https://www.psu.edu/resources/transfer-students/eligibility"]},
  "penn-state-artificial-intelligence-engineering-b95476e4": {"requiredCourses":["Transfer condition — direct transfer to University Park requires at least four semesters of full-time college coursework and a minimum 2.5 GPA. University Park transfer requires at least four semesters of full-time college coursework and a 2.5 minimum GPA; College of Engineering pre-major transfer (18+ credits, no more than two full-time semesters) requires a 3.00 GPA and at least 4 credits of college calculus with a C or better. Applicants with more than two full-time semesters elsewhere may apply directly to this non-enrollment-controlled major with a 2.6 GPA and at least 4 credits of college calculus (C or better). Entrance to the major after admission requires 12-25 graded Penn State credits, the listed entrance courses with a C or better, and a 2.60 cumulative GPA; those entrance courses are shown as recommended preparation, not as direct transfer admission requirements. Checked against official sources on 2027-01-02.","College calculus, at least 4 credits (C or better)"],"recommendedCourses":["Introduction to Computer Programming I","Introduction to Computer Programming II","Calculus I (MATH 140 equivalent)","Calculus II","Physics I (calculus-based, with lab)"],"source":"https://advising.engr.psu.edu/advising/entrance-to-major/transfer-summer-2020-or-later.aspx","sources":["https://advising.engr.psu.edu/advising/entrance-to-major/transfer-summer-2020-or-later.aspx","https://www.psu.edu/resources/transfer-students/eligibility"]},
  "penn-state-biological-engineering-ea6e992c": {"requiredCourses":["Transfer condition — direct transfer to University Park requires at least four semesters of full-time college coursework and a minimum 2.5 GPA. University Park transfer requires at least four semesters of full-time college coursework and a 2.5 minimum GPA; College of Engineering pre-major transfer (18+ credits, no more than two full-time semesters) requires a 3.00 GPA and at least 4 credits of college calculus with a C or better. Applicants with more than two full-time semesters elsewhere may apply directly to this non-enrollment-controlled major with a 2.6 GPA and at least 4 credits of college calculus (C or better). Entrance to the major after admission requires 12-25 graded Penn State credits, the listed entrance courses with a C or better, and a 2.20 cumulative GPA; those entrance courses are shown as recommended preparation, not as direct transfer admission requirements. Note: the Bulletin lists a Spring 2027 update renaming this program Agricultural, Food, and Biosystems Engineering with a 2.20 entrance GPA. Checked against official sources on 2027-01-02.","College calculus, at least 4 credits (C or better)"],"recommendedCourses":["General Chemistry I (CHEM 110 equivalent)","Calculus I (MATH 140 equivalent)","Calculus II","Physics I (calculus-based, with lab)","Cornerstone Engineering Design (EDSGN 100 equivalent)"],"source":"https://advising.engr.psu.edu/advising/entrance-to-major/transfer-summer-2020-or-later.aspx","sources":["https://advising.engr.psu.edu/advising/entrance-to-major/transfer-summer-2020-or-later.aspx","https://www.psu.edu/resources/transfer-students/eligibility"]},
  "penn-state-computer-science-university-park-395433dd": {"requiredCourses":["Transfer condition — direct transfer into this enrollment-controlled major at University Park is not available: University Park transfer requires at least four semesters of full-time college coursework, while applicants with more than two semesters may apply only for a non-enrollment-controlled major, so the pre-major route runs through admission to another Penn State campus followed by transition. University Park transfer requires at least four semesters of full-time college coursework and a 2.5 minimum GPA; College of Engineering pre-major transfer (18+ credits, no more than two full-time semesters) requires a 3.00 GPA and at least 4 credits of college calculus with a C or better. This is an enrollment-controlled major, so applicants with more than two full-time semesters elsewhere cannot apply directly into it; the pre-major route is limited to applicants with no more than two full-time semesters. Entrance to the major after admission requires 12-25 graded Penn State credits, the listed entrance courses with a C or better, and a 3.20 cumulative GPA; those entrance courses are shown as recommended preparation, not as direct transfer admission requirements. Checked against official sources on 2027-01-02.","College calculus, at least 4 credits (C or better)"],"recommendedCourses":["Introduction to Computer Programming I","Introduction to Computer Programming II","Calculus I (MATH 140 equivalent)","Calculus II","Physics I (calculus-based, with lab)"],"source":"https://advising.engr.psu.edu/advising/entrance-to-major/transfer-summer-2020-or-later.aspx","sources":["https://advising.engr.psu.edu/advising/entrance-to-major/transfer-summer-2020-or-later.aspx","https://www.psu.edu/resources/transfer-students/eligibility"]},
  "penn-state-data-sciences-a3987d4a": {"requiredCourses":["Transfer condition — Data Sciences is an intercollege major; the engineering transfer rules and entrance requirements in this entry apply to the Computational option in the College of Engineering only (the Applied option is in the College of Information Sciences and Technology and Statistical Modeling is in the Eberly College of Science, with separate requirements). Direct transfer to University Park requires at least four semesters of full-time college coursework and a minimum 2.5 GPA. University Park transfer requires at least four semesters of full-time college coursework and a 2.5 minimum GPA; College of Engineering pre-major transfer (18+ credits, no more than two full-time semesters) requires a 3.00 GPA and at least 4 credits of college calculus with a C or better. Applicants with more than two full-time semesters elsewhere may apply directly to this non-enrollment-controlled major with a 2.6 GPA and at least 4 credits of college calculus (C or better).00 cumulative GPA; those entrance courses are shown as recommended preparation, not as direct transfer admission requirements.Checked against official sources on 2027-01-02.","College calculus, at least 4 credits (C or better)"],"recommendedCourses":["Introduction to Computer Programming I","Introduction to Computer Programming II","Calculus I (MATH 140 equivalent)","Calculus II","Elementary Statistics"],"source":"https://advising.engr.psu.edu/advising/entrance-to-major/transfer-summer-2020-or-later.aspx","sources":["https://advising.engr.psu.edu/advising/entrance-to-major/transfer-summer-2020-or-later.aspx","https://www.psu.edu/resources/transfer-students/eligibility"]},
  "penn-state-engineering-science-8631bb41": {"requiredCourses":["Transfer condition — direct transfer to University Park requires at least four semesters of full-time college coursework and a minimum 2.5 GPA. University Park transfer requires at least four semesters of full-time college coursework and a 2.5 minimum GPA; College of Engineering pre-major transfer (18+ credits, no more than two full-time semesters) requires a 3.00 GPA and at least 4 credits of college calculus with a C or better. Applicants with more than two full-time semesters elsewhere may apply directly to this non-enrollment-controlled major with a 2.6 GPA and at least 4 credits of college calculus (C or better). Entrance to the major after admission requires 12-25 graded Penn State credits, the listed entrance courses with a C or better, and a 3.00 cumulative GPA; those entrance courses are shown as recommended preparation, not as direct transfer admission requirements. Checked against official sources on 2027-01-02.","College calculus, at least 4 credits (C or better)"],"recommendedCourses":["General Chemistry I (CHEM 110 equivalent)","Calculus I (MATH 140 equivalent)","Calculus II","Physics I (calculus-based, with lab)","Cornerstone Engineering Design (EDSGN 100 equivalent)"],"source":"https://advising.engr.psu.edu/advising/entrance-to-major/transfer-summer-2020-or-later.aspx","sources":["https://advising.engr.psu.edu/advising/entrance-to-major/transfer-summer-2020-or-later.aspx","https://www.psu.edu/resources/transfer-students/eligibility"]},
  "penn-state-mechanical-engineering-university-park-cee6ee7a": {"requiredCourses":["Transfer condition — direct transfer into this enrollment-controlled major at University Park is not available: University Park transfer requires at least four semesters of full-time college coursework, while applicants with more than two semesters may apply only for a non-enrollment-controlled major, so the pre-major route runs through admission to another Penn State campus followed by transition. University Park transfer requires at least four semesters of full-time college coursework and a 2.5 minimum GPA; College of Engineering pre-major transfer (18+ credits, no more than two full-time semesters) requires a 3.00 GPA and at least 4 credits of college calculus with a C or better. This is an enrollment-controlled major, so applicants with more than two full-time semesters elsewhere cannot apply directly into it; the pre-major route is limited to applicants with no more than two full-time semesters. Entrance to the major after admission requires 12-25 graded Penn State credits, the listed entrance courses with a C or better, and a 3.20 cumulative GPA; those entrance courses are shown as recommended preparation, not as direct transfer admission requirements. Checked against official sources on 2027-01-02.","College calculus, at least 4 credits (C or better)"],"recommendedCourses":["General Chemistry I (CHEM 110 equivalent)","Calculus I (MATH 140 equivalent)","Calculus II","Physics I (calculus-based, with lab)","Cornerstone Engineering Design (EDSGN 100 equivalent)"],"source":"https://advising.engr.psu.edu/advising/entrance-to-major/transfer-summer-2020-or-later.aspx","sources":["https://advising.engr.psu.edu/advising/entrance-to-major/transfer-summer-2020-or-later.aspx","https://www.psu.edu/resources/transfer-students/eligibility"]},
  "penn-state-nuclear-engineering-6bb64754": {"requiredCourses":["Transfer condition — direct transfer to University Park requires at least four semesters of full-time college coursework and a minimum 2.5 GPA. University Park transfer requires at least four semesters of full-time college coursework and a 2.5 minimum GPA; College of Engineering pre-major transfer (18+ credits, no more than two full-time semesters) requires a 3.00 GPA and at least 4 credits of college calculus with a C or better. Applicants with more than two full-time semesters elsewhere may apply directly to this non-enrollment-controlled major with a 2.6 GPA and at least 4 credits of college calculus (C or better). Entrance to the major after admission requires 12-25 graded Penn State credits, the listed entrance courses with a C or better, and a 2.60 cumulative GPA; those entrance courses are shown as recommended preparation, not as direct transfer admission requirements. Checked against official sources on 2027-01-02.","College calculus, at least 4 credits (C or better)"],"recommendedCourses":["General Chemistry I (CHEM 110 equivalent)","Calculus I (MATH 140 equivalent)","Calculus II","Physics I (calculus-based, with lab)","Cornerstone Engineering Design (EDSGN 100 equivalent)"],"source":"https://advising.engr.psu.edu/advising/entrance-to-major/transfer-summer-2020-or-later.aspx","sources":["https://advising.engr.psu.edu/advising/entrance-to-major/transfer-summer-2020-or-later.aspx","https://www.psu.edu/resources/transfer-students/eligibility"]},
  "penn-state-f1c5c43f-economics-genuine": {"requiredCourses":["Transfer condition — University Park transfer requires at least four semesters of full-time college coursework and a 2.5 minimum GPA. Entrance to this major requires at least a 2.00 cumulative GPA and Microeconomics (ECON 102) and Macroeconomics (ECON 104), plus third-semester classification with a C or better; those entrance courses are shown as recommended preparation, not as direct transfer admission requirements. Penn State states prerequisite coursework may vary by major and not all majors are open to transfer students; the major-specific transfer prerequisites in the official majors listing could not be confirmed in this verification, so this entry needs official confirmation before relying on it."],"recommendedCourses":["Microeconomics","Macroeconomics"],"source":"https://bulletins.psu.edu/undergraduate/colleges/liberal-arts/economics-bs/","sources":["https://bulletins.psu.edu/undergraduate/colleges/liberal-arts/economics-bs/","https://www.psu.edu/resources/transfer-students/eligibility"],"verified":false},
  "penn-state-f1c5c43f-psychology-genuine": {"requiredCourses":["Transfer condition — University Park transfer requires at least four semesters of full-time college coursework and a 2.5 minimum GPA. Entrance to this major requires at least a 2.00 cumulative GPA and Introduction to Psychology (PSYCH 100), Elementary Statistics (STAT 200) or Elementary Statistics in Psychology (PSYCH 200), at least 3 credits of quantification courses beyond STAT 200, and at least 3 credits of social science courses beyond PSYCH 100 with a C or better; those entrance courses are shown as recommended preparation, not as direct transfer admission requirements. Penn State states prerequisite coursework may vary by major and not all majors are open to transfer students; the major-specific transfer prerequisites in the official majors listing could not be confirmed in this verification, so this entry needs official confirmation before relying on it."],"recommendedCourses":["Introduction to Psychology","Elementary Statistics","Quantification (GQ) coursework, 3 credits","Social and Behavioral Sciences (GS) coursework, 3 credits"],"source":"https://bulletins.psu.edu/undergraduate/colleges/liberal-arts/psychology-bs/","sources":["https://bulletins.psu.edu/undergraduate/colleges/liberal-arts/psychology-bs/","https://www.psu.edu/resources/transfer-students/eligibility"],"verified":false},
  "penn-state-f1c5c43f-political-science-genuine": {"requiredCourses":["Transfer condition — University Park transfer requires at least four semesters of full-time college coursework and a 2.5 minimum GPA. Entrance to this major requires at least a 2.00 cumulative GPA and third-semester classification. No specific entrance courses are listed. Penn State states prerequisite coursework may vary by major and not all majors are open to transfer students; the major-specific transfer prerequisites in the official majors listing could not be confirmed in this verification, so this entry needs official confirmation before relying on it."],"recommendedCourses":[],"source":"https://bulletins.psu.edu/undergraduate/colleges/liberal-arts/political-science-ba/political-science-ba.pdf","sources":["https://bulletins.psu.edu/undergraduate/colleges/liberal-arts/political-science-ba/political-science-ba.pdf","https://www.psu.edu/resources/transfer-students/eligibility"],"verified":false},
  "penn-state-f1c5c43f-sociology-genuine": {"requiredCourses":["Transfer condition — University Park transfer requires at least four semesters of full-time college coursework and a 2.5 minimum GPA. Entrance to this major requires at least a 2.00 cumulative GPA and third-semester classification. No specific entrance courses are listed. Penn State states prerequisite coursework may vary by major and not all majors are open to transfer students; the major-specific transfer prerequisites in the official majors listing could not be confirmed in this verification, so this entry needs official confirmation before relying on it."],"recommendedCourses":[],"source":"https://bulletins.psu.edu/undergraduate/colleges/liberal-arts/sociology-bs/","sources":["https://bulletins.psu.edu/undergraduate/colleges/liberal-arts/sociology-bs/","https://www.psu.edu/resources/transfer-students/eligibility"],"verified":false},
  "penn-state-f1c5c43f-history-genuine": {"requiredCourses":["Transfer condition — University Park transfer requires at least four semesters of full-time college coursework and a 2.5 minimum GPA. Entrance to this major requires at least a 2.00 cumulative GPA and third-semester classification. No specific entrance courses are listed. Penn State states prerequisite coursework may vary by major and not all majors are open to transfer students; the major-specific transfer prerequisites in the official majors listing could not be confirmed in this verification, so this entry needs official confirmation before relying on it."],"recommendedCourses":[],"source":"https://bulletins.psu.edu/undergraduate/colleges/liberal-arts/history-ba/","sources":["https://bulletins.psu.edu/undergraduate/colleges/liberal-arts/history-ba/","https://www.psu.edu/resources/transfer-students/eligibility"],"verified":false},
  "penn-state-f1c5c43f-english-genuine": {"requiredCourses":["Transfer condition — University Park transfer requires at least four semesters of full-time college coursework and a 2.5 minimum GPA. Entrance to this major requires at least a 2.00 cumulative GPA and third-semester classification. No specific entrance courses are listed. Penn State states prerequisite coursework may vary by major and not all majors are open to transfer students; the major-specific transfer prerequisites in the official majors listing could not be confirmed in this verification, so this entry needs official confirmation before relying on it."],"recommendedCourses":[],"source":"https://bulletins.psu.edu/undergraduate/colleges/liberal-arts/english-ba/","sources":["https://bulletins.psu.edu/undergraduate/colleges/liberal-arts/english-ba/","https://www.psu.edu/resources/transfer-students/eligibility"],"verified":false},
  "penn-state-f1c5c43f-philosophy-genuine": {"requiredCourses":["Transfer condition — University Park transfer requires at least four semesters of full-time college coursework and a 2.5 minimum GPA. Entrance to this major requires at least a 2.00 cumulative GPA and third-semester classification. No specific entrance courses are listed. Penn State states prerequisite coursework may vary by major and not all majors are open to transfer students; the major-specific transfer prerequisites in the official majors listing could not be confirmed in this verification, so this entry needs official confirmation before relying on it."],"recommendedCourses":[],"source":"https://bulletins.psu.edu/undergraduate/colleges/liberal-arts/philosophy-ba/","sources":["https://bulletins.psu.edu/undergraduate/colleges/liberal-arts/philosophy-ba/","https://www.psu.edu/resources/transfer-students/eligibility"],"verified":false},
  "penn-state-f1c5c43f-public-health-genuine": {"requiredCourses":["Transfer condition — University Park transfer requires at least four semesters of full-time college coursework and a 2.5 minimum GPA. Entrance to this major requires at least a 2.00 cumulative GPA and third-semester classification. No specific entrance courses are listed. Penn State states prerequisite coursework may vary by major and not all majors are open to transfer students; the major-specific transfer prerequisites in the official majors listing could not be confirmed in this verification, so this entry needs official confirmation before relying on it."],"recommendedCourses":[],"source":"https://bulletins.psu.edu/undergraduate/colleges/health-human-development/public-health-bs/","sources":["https://bulletins.psu.edu/undergraduate/colleges/health-human-development/public-health-bs/","https://www.psu.edu/resources/transfer-students/eligibility"],"verified":false},
  "penn-state-f1c5c43f-biology-genuine": {"requiredCourses":["Transfer condition — University Park transfer requires at least four semesters of full-time college coursework and a 2.5 minimum GPA. Entrance to this major requires at least a 2.00 cumulative GPA and Biology I (BIOL 110 or equivalent), General Chemistry I (CHEM 110), Calculus I (MATH 140), and one of Cell Biology / Ecology / Physiology (BIOL 220W, 230W, or 240W series) with a C or better; those entrance courses are shown as recommended preparation, not as direct transfer admission requirements. Penn State states prerequisite coursework may vary by major and not all majors are open to transfer students; the major-specific transfer prerequisites in the official majors listing could not be confirmed in this verification, so this entry needs official confirmation before relying on it."],"recommendedCourses":["Biology I with lab","General Chemistry I (CHEM 110 equivalent)","Calculus I","One of Cell and Molecular Biology, Organismal Biology, or Population and Community Ecology (BIOL 220W, 230W, or 240W equivalent)"],"source":"https://bulletins.psu.edu/undergraduate/colleges/university-college/biology-bs/","sources":["https://bulletins.psu.edu/undergraduate/colleges/university-college/biology-bs/","https://www.psu.edu/resources/transfer-students/eligibility"],"verified":false},
  "penn-state-f1c5c43f-biochemistry-genuine": {"requiredCourses":["Transfer condition — University Park transfer requires at least four semesters of full-time college coursework and a 2.5 minimum GPA. Entrance to this major requires at least a 2.00 cumulative GPA and General Chemistry I and II with labs (CHEM 110, 111, 112) and Calculus I (MATH 140); the official major name is Biochemistry and Molecular Biology with a C or better; those entrance courses are shown as recommended preparation, not as direct transfer admission requirements. Penn State states prerequisite coursework may vary by major and not all majors are open to transfer students; the major-specific transfer prerequisites in the official majors listing could not be confirmed in this verification, so this entry needs official confirmation before relying on it."],"recommendedCourses":["General Chemistry I with lab (CHEM 110 and 111 equivalent)","General Chemistry II (CHEM 112 equivalent)","Calculus I"],"source":"https://bulletins.psu.edu/undergraduate/colleges/berks/biochemistry-molecular-biology-bs/","sources":["https://bulletins.psu.edu/undergraduate/colleges/berks/biochemistry-molecular-biology-bs/","https://www.psu.edu/resources/transfer-students/eligibility"],"verified":false},
  "penn-state-f1c5c43f-chemistry-genuine": {"requiredCourses":["Transfer condition — University Park transfer requires at least four semesters of full-time college coursework and a 2.5 minimum GPA. Entrance to this major requires at least a 2.00 cumulative GPA and General Chemistry I and II with labs (CHEM 110, 111, 112, 113), Organic Chemistry I (CHEM 210), and Calculus I and II (MATH 140, 141), each C or better with a combined GPA of at least 2.50 in those courses with a C or better; those entrance courses are shown as recommended preparation, not as direct transfer admission requirements. Penn State states prerequisite coursework may vary by major and not all majors are open to transfer students; the major-specific transfer prerequisites in the official majors listing could not be confirmed in this verification, so this entry needs official confirmation before relying on it."],"recommendedCourses":["General Chemistry I (CHEM 110 equivalent)","General Chemistry II with lab (CHEM 112 and 113 equivalent)","Organic Chemistry I","Calculus I","Calculus II"],"source":"https://bulletins.psu.edu/undergraduate/colleges/eberly-science/chemistry-bs/","sources":["https://bulletins.psu.edu/undergraduate/colleges/eberly-science/chemistry-bs/","https://www.psu.edu/resources/transfer-students/eligibility"],"verified":false},
  "penn-state-f1c5c43f-physics-genuine": {"requiredCourses":["Transfer condition — University Park transfer requires at least four semesters of full-time college coursework and a 2.5 minimum GPA. Entrance to this major requires at least a 2.00 cumulative GPA and General Chemistry I (CHEM 110), Calculus I and II (MATH 140, 141), and Physics I and II (PHYS 211, 212) with a C or better; those entrance courses are shown as recommended preparation, not as direct transfer admission requirements. Penn State states prerequisite coursework may vary by major and not all majors are open to transfer students; the major-specific transfer prerequisites in the official majors listing could not be confirmed in this verification, so this entry needs official confirmation before relying on it."],"recommendedCourses":["General Chemistry I (CHEM 110 equivalent)","Calculus I","Calculus II","Physics I (calculus-based, with lab)","Physics II (calculus-based, with lab)"],"source":"https://bulletins.psu.edu/undergraduate/colleges/eberly-science/physics-bs/","sources":["https://bulletins.psu.edu/undergraduate/colleges/eberly-science/physics-bs/","https://www.psu.edu/resources/transfer-students/eligibility"],"verified":false},
  "penn-state-f1c5c43f-mathematics-genuine": {"requiredCourses":["Transfer condition — University Park transfer requires at least four semesters of full-time college coursework and a 2.5 minimum GPA. Entrance to this major requires at least a 2.00 cumulative GPA and Calculus I and II (MATH 140, 141) with a C or better; those entrance courses are shown as recommended preparation, not as direct transfer admission requirements. Penn State states prerequisite coursework may vary by major and not all majors are open to transfer students; the major-specific transfer prerequisites in the official majors listing could not be confirmed in this verification, so this entry needs official confirmation before relying on it."],"recommendedCourses":["Calculus I","Calculus II"],"source":"https://bulletins.psu.edu/undergraduate/colleges/eberly-science/mathematics-bs/mathematics-bs_howtogetintext.pdf","sources":["https://bulletins.psu.edu/undergraduate/colleges/eberly-science/mathematics-bs/mathematics-bs_howtogetintext.pdf","https://www.psu.edu/resources/transfer-students/eligibility"],"verified":false},
  "penn-state-f1c5c43f-statistics-genuine": {"requiredCourses":["Transfer condition — University Park transfer requires at least four semesters of full-time college coursework and a 2.5 minimum GPA. Entrance to this major requires at least a 2.00 cumulative GPA and Calculus I and II (MATH 140, 141) with a C or better; those entrance courses are shown as recommended preparation, not as direct transfer admission requirements. Penn State states prerequisite coursework may vary by major and not all majors are open to transfer students; the major-specific transfer prerequisites in the official majors listing could not be confirmed in this verification, so this entry needs official confirmation before relying on it."],"recommendedCourses":["Calculus I","Calculus II"],"source":"https://bulletins.psu.edu/undergraduate/colleges/eberly-science/statistics-bs/statistics-bs_howtogetintext.pdf","sources":["https://bulletins.psu.edu/undergraduate/colleges/eberly-science/statistics-bs/statistics-bs_howtogetintext.pdf","https://www.psu.edu/resources/transfer-students/eligibility"],"verified":false}
};

// Majors confirmed not offered as bachelor degrees at that school
// (UCSD official major list 2026-12-23; UCI General Catalogue 2026-27
// checked 2026-12-24: Information Technology, Industrial Engineering,
// Finance, Marketing, Communications, International Relations, Biology,
// Biochemistry are not UCI bachelor majors, Accounting/Management/
// Statistics are minors only); never shown as selectable.
/* Hidden entries: nonexistent majors plus duplicate variants of the same
   major (department-specific entry kept, generic duplicate hidden) so the
   verified-major count equals distinct major names. */
const HIDDEN_NONEXISTENT_MAJORS = new Set(["uc-san-diego-bc540bcb-business-administration","uc-san-diego-bc540bcb-nursing-genuine","uc-san-diego-bc540bcb-finance-genuine","uc-san-diego-bc540bcb-accounting-genuine","uc-san-diego-bc540bcb-marketing-genuine","uc-san-diego-bc540bcb-management-genuine","uc-san-diego-bc540bcb-civil-engineering-genuine","uc-san-diego-bc540bcb-industrial-engineering-genuine","uc-san-diego-bc540bcb-information-technology-genuine","uc-irvine-a176fec7-information-technology-genuine","uc-irvine-a176fec7-industrial-engineering-genuine","uc-irvine-a176fec7-finance-genuine","uc-irvine-a176fec7-accounting-genuine","uc-irvine-a176fec7-marketing-genuine","uc-irvine-a176fec7-management-genuine","uc-irvine-a176fec7-communications-genuine","uc-irvine-a176fec7-international-relations-genuine","uc-irvine-a176fec7-biology-genuine","uc-irvine-a176fec7-biochemistry-genuine","uc-irvine-a176fec7-statistics-genuine","georgia-tech-776cb90e-data-science-genuine","georgia-tech-776cb90e-chemical-engineering-genuine","georgia-tech-776cb90e-technical-communication-genuine","uc-san-diego-bc540bcb-computer-science","uc-san-diego-bc540bcb-computer-engineering","uc-san-diego-bc540bcb-chemical-engineering-genuine","university-of-michigan-industrial-operations-eng-85b41ed0","university-of-michigan-materials-science-engineering-ffe8812d","university-of-michigan-naval-architecture-marine-eng-c0e957d3","university-of-washington-computer-engineering-allen-school-347f00d7","university-of-washington-2fde0bf4-electrical-engineering-genuine","university-of-virginia-uva-d1b41986-information-technology-genuine","university-of-virginia-uva-d1b41986-computer-engineering-genuine","university-of-virginia-uva-d1b41986-electrical-engineering-genuine","university-of-virginia-uva-d1b41986-mechanical-engineering-genuine","university-of-virginia-uva-d1b41986-industrial-engineering-genuine","university-of-virginia-uva-d1b41986-aerospace-engineering-genuine","university-of-virginia-uva-d1b41986-business-administration-genuine","university-of-virginia-uva-d1b41986-finance-genuine","university-of-virginia-uva-d1b41986-accounting-genuine","university-of-virginia-uva-d1b41986-marketing-genuine","university-of-virginia-uva-d1b41986-management-genuine","university-of-virginia-uva-d1b41986-political-science-genuine","university-of-virginia-uva-d1b41986-communications-genuine","university-of-virginia-uva-d1b41986-biochemistry-genuine","university-of-virginia-uva-d1b41986-public-health-genuine","university-of-virginia-uva-d1b41986-international-relations-genuine","university-of-virginia-uva-engineering-science-95c4802c","columbia-university-fafc3474-financial-engineering-genuine","columbia-university-applied-physics-applied-mathematics-e89ded3c","columbia-university-civil-engineering-engineering-mechanics-769716e5","columbia-university-earth-environmental-engineering-c689e36f","columbia-university-engineering-undecided-general-4221a9a8","columbia-university-industrial-engineering-operations-resear-f1afb8cf","columbia-university-materials-science-engineering-70d06be4","uiuc-766d754c-data-science-genuine","uiuc-766d754c-information-technology-genuine","uiuc-766d754c-biomedical-engineering-genuine","uiuc-766d754c-business-administration-genuine","uiuc-766d754c-biology-genuine","uiuc-computer-science-bs-792b8238","uiuc-766d754c-chemical-engineering-genuine","university-of-texas-at-austin-ed8d09cf-computer-engineering-genuine","university-of-texas-at-austin-ed8d09cf-data-science-genuine","university-of-texas-at-austin-ed8d09cf-electrical-engineering-genuine","university-of-texas-at-austin-ed8d09cf-industrial-engineering-genuine","university-of-texas-at-austin-ed8d09cf-materials-science-engineering-genuine","university-of-texas-at-austin-ed8d09cf-applied-mathematics-genuine","university-of-texas-at-austin-ed8d09cf-technical-communication-genuine","purdue-39671bc6-business-administration-genuine","purdue-39671bc6-aerospace-engineering-genuine","purdue-39671bc6-international-relations-genuine","purdue-motorsports-engineering-f01e707b","cornell-university-30aa90f4-data-science-genuine","cornell-university-30aa90f4-information-technology-genuine","cornell-university-30aa90f4-computer-engineering-genuine","cornell-university-30aa90f4-electrical-engineering-genuine","cornell-university-30aa90f4-industrial-engineering-genuine","cornell-university-30aa90f4-aerospace-engineering-genuine","cornell-university-30aa90f4-business-administration-genuine","cornell-university-30aa90f4-finance-genuine","cornell-university-30aa90f4-accounting-genuine","cornell-university-30aa90f4-marketing-genuine","cornell-university-30aa90f4-management-genuine","cornell-university-30aa90f4-biochemistry-genuine","cornell-university-30aa90f4-public-health-genuine","cornell-university-30aa90f4-nursing-genuine","cornell-university-30aa90f4-international-relations-genuine","new-york-university-4665a194-information-technology-genuine","new-york-university-4665a194-computer-engineering-genuine","new-york-university-4665a194-electrical-engineering-genuine","new-york-university-4665a194-mechanical-engineering-genuine","new-york-university-4665a194-civil-engineering-genuine","new-york-university-4665a194-chemical-engineering-genuine","new-york-university-4665a194-industrial-engineering-genuine","new-york-university-4665a194-aerospace-engineering-genuine","new-york-university-4665a194-business-administration-genuine","new-york-university-4665a194-public-health-genuine","new-york-university-4665a194-applied-mathematics","unc-chapel-hill-d480815f-information-technology-genuine","unc-chapel-hill-d480815f-computer-engineering-genuine","unc-chapel-hill-d480815f-electrical-engineering-genuine","unc-chapel-hill-d480815f-mechanical-engineering-genuine","unc-chapel-hill-d480815f-civil-engineering-genuine","unc-chapel-hill-d480815f-chemical-engineering-genuine","unc-chapel-hill-d480815f-industrial-engineering-genuine","unc-chapel-hill-d480815f-aerospace-engineering-genuine","unc-chapel-hill-d480815f-finance-genuine","unc-chapel-hill-d480815f-accounting-genuine","unc-chapel-hill-d480815f-marketing-genuine","unc-chapel-hill-d480815f-biochemistry-genuine","unc-chapel-hill-d480815f-public-health-genuine","unc-chapel-hill-d480815f-international-relations-genuine","uw-madison-951baa16-information-technology-genuine","uw-madison-951baa16-business-administration-genuine","uw-madison-951baa16-communications-genuine","uw-madison-951baa16-public-health-genuine","uw-madison-951baa16-international-relations-genuine","ohio-state-university-58aaadd5-computer-science-genuine","ohio-state-university-58aaadd5-data-science-genuine","ohio-state-university-58aaadd5-information-technology-genuine","ohio-state-university-58aaadd5-computer-engineering-genuine","ohio-state-university-58aaadd5-electrical-engineering-genuine","ohio-state-university-58aaadd5-industrial-engineering-genuine","ohio-state-university-58aaadd5-finance-genuine","ohio-state-university-58aaadd5-accounting-genuine","ohio-state-university-58aaadd5-marketing-genuine","ohio-state-university-58aaadd5-management-genuine","texas-a-m-6e734225-computer-science-genuine","texas-a-m-6e734225-data-science-genuine","texas-a-m-6e734225-information-technology-genuine","texas-a-m-6e734225-finance-genuine","texas-a-m-6e734225-accounting-genuine","texas-a-m-6e734225-marketing-genuine","texas-a-m-6e734225-management-genuine","virginia-tech-d6de387d-data-science-genuine","virginia-tech-d6de387d-industrial-engineering-genuine","virginia-tech-d6de387d-environmental-engineering-genuine","virginia-tech-d6de387d-applied-mathematics-genuine","virginia-tech-d6de387d-business-administration-genuine","penn-state-f1c5c43f-computer-science-genuine","penn-state-f1c5c43f-data-science-genuine","penn-state-f1c5c43f-information-technology-genuine","penn-state-f1c5c43f-business-administration-genuine","penn-state-f1c5c43f-finance-genuine","penn-state-f1c5c43f-accounting-genuine","penn-state-f1c5c43f-marketing-genuine","penn-state-f1c5c43f-management-genuine","penn-state-f1c5c43f-communications-genuine","penn-state-f1c5c43f-nursing-genuine","penn-state-f1c5c43f-international-relations-genuine","penn-state-computer-science-up-beaver-brandywine-hazelton-a13127a6","penn-state-f1c5c43f-mechanical-engineering-genuine","penn-state-mechanical-engineering-up-scranton-f8cdb019","penn-state-engineering-general-01b163f2"]);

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
    const majors = visibleMajors(school);
    const keyOf = (m) => slugifyName(m.name).replace(/-cse-dept$/, "").replace(/-coe$/, "").replace(/-lsa$/, "");
    major = majors.find((m) =>
      m.id === DEEP_LINK_PARAMS.major || slugifyName(m.name) === wantMajor ||
      m.id.slice(school.id.length + 1) === wantMajor)
      || majors.find((m) => keyOf(m) === wantMajor && isVerifiedMajor(m.id))
      || majors.find((m) => keyOf(m).endsWith("-" + wantMajor) && isVerifiedMajor(m.id))
      || majors.find((m) => keyOf(m) === wantMajor)
      || majors.find((m) => keyOf(m).endsWith("-" + wantMajor));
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
  [/^georgia-tech-/, "2026-12-25"],
  [/^university-of-michigan-/, "2026-12-25"],
  [/^university-of-washington-/, "2026-12-26"],
  [/^university-of-virginia-/, "2026-12-27"],
  [/^columbia-/, "2026-12-28"],
  [/^uiuc-/, "2026-12-28"],
  [/^university-of-texas-at-austin-/, "2026-12-29"],
  [/^purdue-/, "2026-12-29"],
  [/^cornell-/, "2026-12-30"],
  [/^new-york-university-/, "2026-12-30"],
  [/^unc-chapel-hill-/, "2026-12-31"],
  [/^uw-madison-/, "2026-12-31"],
  [/^ohio-state-university-/, "2027-01-01"],
  [/^texas-a-m-/, "2027-01-01"],
  [/^virginia-tech-/, "2027-01-02"],
  [/^penn-state-/, "2027-01-02"]
];
function verifiedDateFor(majorId) {
  for (const [re, d] of VERIFIED_DATES) if (re.test(majorId)) return d;
  return null;
}
function isVerifiedMajor(majorId) {
  const ov = VERIFIED_REQUIREMENT_OVERRIDES[majorId];
  return !!ov && ov.verified !== false;
}
/* Verified coverage counts are derived from the data, never hardcoded.
   Once the school data is loaded they count visible verified majors per
   school; before that (home first paint) they count the verified
   requirement overrides shipped in this file, grouped by the same
   school patterns that carry verification dates. Both paths must agree;
   the round-3 test asserts that against the explore screen. */
function verifiedCounts() {
  if (window.transferDatabase && schools().length) {
    let majors = 0, schoolCount = 0;
    for (const school of schools()) {
      const vc = verifiedMajorCount(school);
      if (vc > 0) { schoolCount++; majors += vc; }
    }
    return { schools: schoolCount, majors };
  }
  const ids = Object.keys(VERIFIED_REQUIREMENT_OVERRIDES)
    .filter((id) => isVerifiedMajor(id) && !HIDDEN_NONEXISTENT_MAJORS.has(id));
  const matched = new Set();
  let unmatched = 0;
  for (const id of ids) {
    const idx = VERIFIED_DATES.findIndex(([re]) => re.test(id));
    if (idx >= 0) matched.add(idx); else unmatched++;
  }
  return { schools: matched.size + (unmatched ? 1 : 0), majors: ids.length };
}

/* ---------- state ---------- */
const FREE_TARGET_LIMIT = 3;
const state = {
  from: null,            // 'cc' | '4yr' | 'kr' | 'other'
  gpa: null,             // range label key value, e.g. '3.5-3.8' | 'none'
  gpaExact: null, credits: null, targetTerm: null,
  originSchool: "", originState: null, residency: null,
  courseStatus: {}, traps: {}, cBelow: null, comp: null, testScore: "", satScore: "",
  labStatus: {}, customCourses: [],
  courseSeg: "direct",
  modules: { gradesDone: false, belowB: [], ecDone: false, ecCats: [], ecDuration: null, ecRole: null, ecRelated: null,
    essayDone: false, essayTopic: null, essayWhy: null, essayStatus: null, essayFeedback: null, recStatus: null },
  moduleFeedback: "", micro: { gpa: null, req: null, term: null }, shareOptIn: false,
  schoolId: null,
  majorId: null,
  majorCat: null, region: null, budget: null, applyCount: null, visa: null, gradGoal: null, gradeHistory: [], recentGpa: null, apIb: null,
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
    from: state.from, gpa: state.gpa, gpaExact: state.gpaExact, credits: state.credits,
    targetTerm: state.targetTerm, originState: state.originState,
    residency: state.residency, courseStatus: state.courseStatus, traps: state.traps,
    labStatus: state.labStatus, customCourses: state.customCourses,
    cBelow: state.cBelow, comp: state.comp, testScore: state.testScore, satScore: state.satScore,
    schoolId: state.schoolId, majorId: state.majorId, modules: state.modules,
    majorCat: state.majorCat, region: state.region, budget: state.budget, applyCount: state.applyCount, visa: state.visa, gradGoal: state.gradGoal, gradeHistory: state.gradeHistory, recentGpa: state.recentGpa, apIb: state.apIb,
    takenRaw: [...state.takenRaw], targets: state.targets, currentTarget: state.currentTarget
  };
}
function snapshotHasData(snap) {
  return !!snap && !!(snap.from || snap.gpa || snap.schoolId || snap.majorId || snap.majorCat ||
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
    const hist = localStorage.getItem("tc_grade_history");
    if (hist) state.gradeHistory = JSON.parse(hist) || [];
  } catch (e) { /* ignore */ }
  try {
    const raw = localStorage.getItem("tc_state_v2");
    if (!raw) return;
    const snap = JSON.parse(raw);
    if (snapshotHasData(snap)) savedSnapshot = snap;
  } catch (e) { /* corrupted state: start fresh */ }
}
function resetDiagnosis() {
  pendingAdd = null;
  state.from = null; state.gpa = null; state.gpaExact = null; state.credits = null;
  state.targetTerm = null; state.originSchool = ""; state.originState = null; state.residency = null;
  state.courseStatus = {}; state.traps = {}; state.cBelow = null; state.comp = null;
  state.labStatus = {}; state.customCourses = [];
  state.testScore = ""; state.satScore = ""; state.courseSeg = "direct";
  state.modules = { gradesDone: false, belowB: [], ecDone: false, ecCats: [], ecDuration: null, ecRole: null, ecRelated: null,
    essayDone: false, essayTopic: null, essayWhy: null, essayStatus: null, essayFeedback: null, recStatus: null };
  state.moduleFeedback = ""; state.micro = { gpa: null, req: null, term: null }; state.shareOptIn = false;
  state.schoolId = null; state.majorId = null;
  state.majorCat = null; state.region = null; state.budget = null; state.applyCount = null; state.visa = null; state.gradGoal = null; state.recentGpa = null; state.apIb = null; pfStep = 1; /* gradeHistory survives reset for re-check comparison */
  pfWhatIf = 0;
  wiState = null;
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
  state.gpaExact = snap.gpaExact || null; state.credits = snap.credits || null;
  state.targetTerm = snap.targetTerm || null; state.originSchool = ""; /* origin-school name input was removed; never resurrect it from old snapshots */
  state.originState = snap.originState || null; state.residency = snap.residency || null;
  state.courseStatus = snap.courseStatus || {}; state.traps = snap.traps || {};
  state.labStatus = snap.labStatus || {}; state.customCourses = Array.isArray(snap.customCourses) ? snap.customCourses : [];
  state.cBelow = snap.cBelow || null; state.comp = snap.comp || null;
  state.testScore = snap.testScore || ""; state.satScore = snap.satScore || "";
  if (snap.modules) state.modules = Object.assign(state.modules, snap.modules);
  state.schoolId = snap.schoolId || null;
  state.majorId = snap.majorId || null;
  state.majorCat = snap.majorCat || null; state.region = snap.region || null;
  state.budget = snap.budget || null; state.applyCount = snap.applyCount || null; state.visa = snap.visa || null; state.gradGoal = snap.gradGoal || null;
  state.recentGpa = snap.recentGpa || null; state.apIb = snap.apIb || null;
  const byId = new Map();
  for (const h of [...(state.gradeHistory || []), ...(Array.isArray(snap.gradeHistory) ? snap.gradeHistory : [])]) {
    const k = h.id || [h.date, h.schoolId, h.majorId, h.grade, Math.random()].join("|");
    if (!byId.has(k)) byId.set(k, h);
  }
  state.gradeHistory = [...byId.values()];
  state.takenRaw = new Set(Array.isArray(snap.takenRaw) ? snap.takenRaw : []);
  state.targets = Array.isArray(snap.targets) ? snap.targets : [];
  state.currentTarget = typeof snap.currentTarget === "number" ? snap.currentTarget : -1;
  if (state.targets.length) {
    if (state.currentTarget < 0 || state.currentTarget >= state.targets.length) state.currentTarget = 0;
    const target = state.targets[state.currentTarget];
    state.schoolId = target.schoolId; state.majorId = target.majorId;
    return "result";
  }
  if (!state.schoolId && state.majorCat && state.from && (state.gpa || state.gpaExact)) return "portfolio";
  if (!state.schoolId) return state.majorCat ? "profile" : "q1";
  if (!state.majorId) return "q2";
  if (!state.from) return "q3";
  if (!state.gpa && !state.gpaExact) return "q4";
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

/* Display-name corrections for raw-data entries whose name does not match
   the major id (verified against official major lists 2026-12-25). */
const MAJOR_DISPLAY_FIXES = {
  "uc-san-diego-mechanical-aerospace-engineering-aerospace-engi-5f5111a8": "Mechanical & Aerospace Engineering — Aerospace Engineering",
  "uc-san-diego-mechanical-aerospace-engineering-mechanical-eng-2638f5fd": "Mechanical & Aerospace Engineering — Mechanical Engineering",
  "uc-san-diego-electrical-computer-engineering-computer-engine-e098993b": "Electrical & Computer Engineering — Computer Engineering",
  "georgia-tech-776cb90e-applied-mathematics-genuine": "Mathematics",
  "university-of-michigan-cc40378b-computer-science-genuine": "Computer Science (LSA)",
  "university-of-virginia-uva-d1b41986-computer-science-genuine": "Computer Science (B.A.)"
};
function visibleMajors(school) {
  return (school.majors || [])
    .filter((m) => !HIDDEN_NONEXISTENT_MAJORS.has(m.id))
    .map((m) => MAJOR_DISPLAY_FIXES[m.id] ? { ...m, name: MAJOR_DISPLAY_FIXES[m.id] } : m);
}
function verifiedMajorCount(school) {
  return visibleMajors(school).filter((m) => isVerifiedMajor(m.id)).length;
}
/* U.S. News Best Colleges 2027 (released Sep 2026), National Universities.
   Cal Poly SLO is Regional Universities West #1, a separate category, so it
   sorts after the national list and is labeled as regional. Ties keep
   alphabetical order. Rank is display order only: it never changes a
   grade, a group, or verification status. */
const US_NEWS_2027_RANK = {
  "mit-7abc1a23": 1, "harvard-university-cdd16461": 3, "yale-university-af30ac76": 4,
  "california-institute-of-technology-80ddec2a": 5, "stanford-university-269fc60a": 5,
  "duke-university-296f426b": 8, "johns-hopkins-university-6f689cc1": 9,
  "northwestern-university-4a946cb3": 9, "university-of-chicago-f7a9cb32": 9,
  "columbia-university-fafc3474": 12, "carnegie-mellon-university-3ce86f57": 14,
  "cornell-university-30aa90f4": 14, "rice-university-b1fd17d1": 16,
  "vanderbilt-university-b8a7c293": 16, "washington-university-in-st-louis-washu-e309faa1": 16,
  "uc-berkeley-362f972e": 20, "ucla": 20, "university-of-notre-dame-e9fb210a": 20,
  "university-of-michigan-cc40378b": 25, "university-of-virginia-uva-d1b41986": 26,
  "unc-chapel-hill-d480815f": 27, "usc-university-of-southern-california-608be272": 27,
  "georgia-tech-776cb90e": 29, "uc-san-diego-bc540bcb": 29,
  "boston-college-76a3e937": 31, "new-york-university-4665a194": 31,
  "boston-university-d78d362e": 34, "uc-davis": 34, "uc-irvine-a176fec7": 34,
  "university-of-florida-9e7ab214": 34, "uiuc-766d754c": 34,
  "university-of-texas-at-austin-ed8d09cf": 34, "uw-madison-951baa16": 34,
  "northeastern-university-56c02dd8": 42, "ohio-state-university-58aaadd5": 44,
  "rutgers-university-fb5dfe1c": 44, "uc-santa-barbara": 44,
  "university-of-maryland-college-park-umd-6f986a9a": 49,
  "university-of-rochester-87b71d5f": 49, "university-of-washington-2fde0bf4": 49,
  "university-of-georgia-9fd24e81": 52, "virginia-tech-d6de387d": 52,
  "penn-state-f1c5c43f": 55, "purdue-39671bc6": 55,
  "stevens-institute-of-technology-81d6689e": 59, "stony-brook-university-6ae372f8": 59,
  "texas-a-m-6e734225": 59, "university-of-minnesota-twin-cities-0222c69b": 59,
  "university-of-pittsburgh-4e7a892b": 59, "michigan-state-university-f9a5c361": 69,
  "rensselaer-polytechnic-institute-837c9cb0": 69, "uc-merced": 69,
  "north-carolina-state-university-1b2c3d4e": 73,
  "worcester-polytechnic-institute-169dc5bf": 73, "drexel-university-5a6b7c8d": 80,
  "uc-riverside": 80, "university-at-buffalo-3cd4e2a8": 85,
  "university-of-colorado-boulder-c326b5a0": 109, "uc-santa-cruz": 109,
  "iowa-state-university-7a8b9c0d": 116, "arizona-state-university-4e79aa20": 121,
  "university-of-utah-1b3c5d7e": 179
};
const US_NEWS_2027_REGIONAL_WEST = { "cal-poly-san-luis-obispo-060450c5": 1 };
function schoolRank(school) { return US_NEWS_2027_RANK[school.id] || null; }
function schoolRankLabel(school) {
  const r = schoolRank(school);
  if (r) return t("rank_national", { rank: r });
  const reg = US_NEWS_2027_REGIONAL_WEST[school.id];
  return reg ? t("rank_regional_west", { rank: reg }) : "";
}
function sortedSchools() {
  return [...schools()].sort((a, b) => {
    const ra = schoolRank(a) || 10000, rb = schoolRank(b) || 10000;
    if (ra !== rb) return ra - rb;
    return a.name.localeCompare(b.name);
  });
}

const PLACEHOLDER_RE = /holistic|지정되지|not specified|공식 필수|미게시|no explicit prerequisite/i;
const CONDITION_RE = /(minimum|최소).{0,30}(gpa|학점|credit|semester|quarter)|gpa.{0,20}(minimum|이상|or better|required)|each course .{0,12}or better|all (required )?courses .{0,20}or better|no screening courses|no (specific )?prerequisite courses (are )?required|completed by the .* deadline|minimum \d+ (semester|quarter|transferable)|c-? or better|maximum \d+ transfer credits|capacity-constrained|minimum-requirements major|each prerequisite|prerequisite cumulative|apply to .*department|writing skills assessment|admission is to the|not by major|not directly to a major|specific course prerequisite requirements|closed to (external )?transfer/i;

function splitRequirements(lines) {
  const courses = [], conditions = [];
  for (const raw of lines || []) {
    const line = String(raw || "").trim();
    if (!line) continue;
    if (/^Transfer condition —/.test(line) || CONDITION_RE.test(line) || /^(cumulative |overall )?gpa \d/i.test(line)) conditions.push(line);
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
  let required = [], recommended = [], source = null, sources = [], verified = false;
  if (override) {
    required = override.requiredCourses || [];
    recommended = override.recommendedCourses || [];
    source = override.source || null;
    sources = override.sources && override.sources.length ? override.sources : (source ? [source] : []);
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
    sources = source ? [source] : [];
    verified = false; /* raw-data confidence alone never earns the badge */
  }
  const req = splitRequirements(required);
  const rec = splitRequirements(recommended);
  const hasCourseData = req.courses.length > 0 || rec.courses.length > 0;
  return {
    school, major, verified,
    verifiedDate: verified ? verifiedDateFor(majorId) : null,
    source,
    sources,
    requiredCourses: req.courses,
    requiredExpectation: override && override.requiredExpectation ? override.requiredExpectation : null,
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
  /* Course-number sequences the catalog patterns miss:
     UCSD MATH 20A/20B/20C = Calculus I/II/III (20C has no "III" in its
     title); UCI PHYSICS 7C/7D/7E "Classical Physics" = Physics I/II/III,
     while Berkeley PHYSICS 7C is Physics III — the "Classical Physics"
     title is what disambiguates, so bare 7C keeps the catalog meaning. */
  const rawText = String(rawCourse || "");
  const special = [];
  if (/\bmath\s*20a\b/i.test(rawText)) special.push("calc-1");
  if (/\bmath\s*20b\b/i.test(rawText)) special.push("calc-2");
  if (/\bmath\s*20c\b/i.test(rawText)) special.push("calc-3");
  if (/classical physics/i.test(rawText)) {
    if (/\b7c\b/i.test(rawText)) special.push("physics-1");
    if (/\b7d\b/i.test(rawText)) special.push("physics-2");
    if (/\b7e\b/i.test(rawText)) special.push("physics-3");
  } else if (/physics\s*7[abc]\b/i.test(rawText) || /physics for scientists and engineers/i.test(rawText)) {
    /* Berkeley PHYSICS 7A/7B/7C = Physics I/II/III */
    if (/\b7a\b/i.test(rawText) || /engineers i\b/i.test(rawText)) special.push("physics-1");
    if (/\b7b\b/i.test(rawText) || /engineers ii\b/i.test(rawText)) special.push("physics-2");
    if (/\b7c\b/i.test(rawText) || /engineers iii\b/i.test(rawText)) special.push("physics-3");
  }
  const matches = catalog.filter((c) => (c.patterns || []).some((p) => patternMatches(rawCourse, p)));
  const byCategory = new Map();
  for (const c of matches) {
    const cur = byCategory.get(c.category);
    if (!cur || c.level > cur.level) byCategory.set(c.category, { level: c.level, ids: [c.id] });
    else if (c.level === cur.level && !cur.ids.includes(c.id)) cur.ids.push(c.id);
  }
  const ids = [...byCategory.values()].flatMap((v) => v.ids);
  for (const id of special) {
    /* A special sequence id replaces any same-family catalog hit at a
       different level (e.g. generic "calculus" -> calc-1 on a 20C line). */
    const family = id.startsWith("calc-") ? /^calc-\d$/ : /^physics-\d$/;
    for (let i = ids.length - 1; i >= 0; i--) if (family.test(ids[i]) && ids[i] !== id) ids.splice(i, 1);
    if (!ids.includes(id)) ids.push(id);
  }
  return ids;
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


/* ---------- states, range expansion, lab, course-name matching ---------- */
const US_STATES = [["al","Alabama"],["ak","Alaska"],["az","Arizona"],["ar","Arkansas"],["ca","California"],["co","Colorado"],["ct","Connecticut"],["de","Delaware"],["fl","Florida"],["ga","Georgia"],["hi","Hawaii"],["id","Idaho"],["il","Illinois"],["in","Indiana"],["ia","Iowa"],["ks","Kansas"],["ky","Kentucky"],["la","Louisiana"],["me","Maine"],["md","Maryland"],["ma","Massachusetts"],["mi","Michigan"],["mn","Minnesota"],["ms","Mississippi"],["mo","Missouri"],["mt","Montana"],["ne","Nebraska"],["nv","Nevada"],["nh","New Hampshire"],["nj","New Jersey"],["nm","New Mexico"],["ny","New York"],["nc","North Carolina"],["nd","North Dakota"],["oh","Ohio"],["ok","Oklahoma"],["or","Oregon"],["pa","Pennsylvania"],["ri","Rhode Island"],["sc","South Carolina"],["sd","South Dakota"],["tn","Tennessee"],["tx","Texas"],["ut","Utah"],["vt","Vermont"],["va","Virginia"],["wa","Washington"],["wv","West Virginia"],["wi","Wisconsin"],["wy","Wyoming"]];
const SCHOOL_STATE = { "ucla":"ca","uc-berkeley-362f972e":"ca","uc-san-diego-bc540bcb":"ca","uc-irvine-a176fec7":"ca","uc-davis":"ca","uc-santa-barbara":"ca","uc-santa-cruz":"ca","uc-riverside":"ca","uc-merced":"ca","georgia-tech-776cb90e":"ga","university-of-michigan-cc40378b":"mi","unc-chapel-hill-d480815f":"nc","university-of-virginia-uva-d1b41986":"va","university-of-texas-at-austin-ed8d09cf":"tx","uiuc-766d754c":"il","uw-madison-951baa16":"wi","ohio-state-university-58aaadd5":"oh","arizona-state-university-4e79aa20":"az","university-of-washington-2fde0bf4":"wa" };
function stateName(code) {
  const f = US_STATES.find(([c]) => c === code);
  return f ? f[1] + " (" + code.toUpperCase() + ")" : (code === "outside" ? t("state_outside") : "");
}
const ROMAN = { I: 1, II: 2, III: 3, IV: 4 };
const ROMAN_BY_N = { 1: "I", 2: "II", 3: "III", 4: "IV" };
/* "Calculus I-III (MATH 124, 125, 126 equivalents)" -> ["Calculus I","Calculus II","Calculus III"]
   so each level is picked separately. Returns null when not a clean range. */
function expandRangeRaw(raw) {
  const text = String(raw || "");
  if (/complete with|in progress|one of/i.test(text)) return null;
  const m = text.match(/\b(I{1,3}|IV)\s*[-–]\s*(I{1,3}|IV)\b/);
  if (!m) return null;
  const a = ROMAN[m[1]], b = ROMAN[m[2]];
  if (!a || !b || b <= a || b - a > 2) return null;
  let base = text.replace(/\s*\([^)]*\)\s*/g, " ").replace(/\s+/g, " ").trim();
  base = base.replace(/^[^:]{0,40}:\s*/, "");
  if (!/(calculus|physics|chemistry|biology|organic|algebra|composition)/i.test(base)) return null;
  const out = [];
  for (let n = a; n <= b; n++) out.push(base.replace(/\b(I{1,3}|IV)\s*[-–]\s*(I{1,3}|IV)\b/, ROMAN_BY_N[n]).trim());
  return out;
}
function labSubject(raw) {
  return /(physics|chemistry|biology|lab science|organic|biochemistry|microbiology|anatomy|geology|astronomy)/i.test(String(raw || ""));
}
function needsLabExplicit(raw) {
  const x = String(raw || "");
  if (/no lab required|lab not required/i.test(x)) return false;
  return /(with lab|including lab|lab included|lab science|&\s*lab|and lab|\+ ?lab|laboratory|\blab\b|\b\d{1,3}[a-z]?l[a-z]?\b)/i.test(x);
}
/* Lecture done but lab unconfirmed: explicit lab requirement + lab not taken
   = unmet; lab merely unanswered = needs checking, never assumed done. */
function labAdjustedStatus(raw, status) {
  if (status !== "done") return status;
  const labels = expandRangeRaw(raw) || [raw];
  const vals = labels.map((l) => (state.labStatus || {})[l]);
  if (needsLabExplicit(raw)) {
    if (vals.includes("no")) return "missing";
    if (vals.some((v) => v !== "yes")) return "unknown";
    return status;
  }
  /* Lab question is shown for science courses; a "lab not taken" answer is
     never discarded — it becomes needs-checking, not assumed satisfied. */
  if (labSubject(raw) && vals.includes("no")) return "unknown";
  return status;
}
/* --- free-text course matching: normalize -> synonyms -> token similarity.
   Candidates are always shown for the user to confirm; nothing auto-matches. --- */
const COURSE_SYNONYMS = [
  [/\bcalc\b/g, "calculus"], [/\bgen\.? chem\b/g, "general chemistry"], [/\borgo\b/g, "organic chemistry"],
  [/\bchem\b/g, "chemistry"], [/\bphys\b/g, "physics"], [/\bbio\b/g, "biology"],
  [/\bstats?\b/g, "statistics"], [/\bdiff\.? eq(uations?)?\b/g, "differential equations"],
  [/\blin\.? alg(ebra)?\b/g, "linear algebra"], [/\bcomp\.? sci\b/g, "computer science"],
  [/\becon\b/g, "economics"], [/\bpsych\b/g, "psychology"], [/\beng\.? comp\b/g, "english composition"],
  [/\bmultivar(iable)?\b/g, "multivariable"], [/\bintro\b/g, "introduction"]
];
const KO_COURSE_SYNONYMS = [["미적분학","calculus"],["미적분","calculus"],["일반물리학","physics"],["일반물리","physics"],["물리학","physics"],["물리","physics"],["일반화학","general chemistry"],["유기화학","organic chemistry"],["화학","chemistry"],["생물학","biology"],["생물","biology"],["선형대수","linear algebra"],["미분방정식","differential equations"],["통계학","statistics"],["통계","statistics"],["경제학","economics"],["심리학","psychology"],["영어작문","english composition"],["프로그래밍","programming"],["실험","lab"],["微积分","calculus"],["物理","physics"],["化学","chemistry"],["生物","biology"],["线性代数","linear algebra"],["统计","statistics"]];
function normalizeCourseName(v) {
  let raw = String(v || "");
  for (const [ko, en] of KO_COURSE_SYNONYMS) raw = raw.split(ko).join(" " + en + " ");
  let x = " " + raw.toLowerCase().replace(/[-_/]/g, " ").replace(/[^a-z0-9+ ]/g, " ") + " ";
  x = x.replace(/\b(iii|ii|iv|i)\b/g, (m) => String(ROMAN[m.toUpperCase()]));
  x = x.replace(/\b(one|two|three|four)\b/g, (m) => String({ one: 1, two: 2, three: 3, four: 4 }[m]));
  for (const [re, to] of COURSE_SYNONYMS) x = x.replace(re, to);
  x = x.replace(/\b[a-z]{2,5}\s?\d{3,4}[a-z]?\b/g, " "); /* drop course codes like MATH 151 */
  return x.replace(/\s+/g, " ").trim();
}
function courseTokens(v) {
  return new Set(normalizeCourseName(v).split(" ").filter((w) => w && !["the","of","and","for","with","lab","laboratory","course","equivalent","equivalents"].includes(w)));
}
function matchCandidates(input, program) {
  const pool = [];
  for (const raw of [...(program.requiredCourses || []), ...(program.recommendedCourses || [])]) {
    const subs = expandRangeRaw(raw);
    if (subs) subs.forEach((sub) => pool.push(sub)); else pool.push(raw);
  }
  const inTokens = courseTokens(input);
  if (![...inTokens].some((w) => /[a-z]/.test(w))) return []; /* number-only input never matches */
  const inIds = new Set(canonicalIds(input));
  const inNums = [...inTokens].filter((w) => /^\d+$/.test(w));
  const scored = pool.map((raw) => {
    const toks = courseTokens(raw);
    const alphaInter = [...inTokens].filter((w) => /[a-z]/.test(w) && toks.has(w)).length;
    const candNums = [...toks].filter((w) => /^\d+$/.test(w));
    if (!alphaInter) return { raw, score: 0 }; /* shared number alone is not a match */
    if (inNums.length && candNums.length && !inNums.some((n) => candNums.includes(n))) return { raw, score: 0 };
    /* CHEM 1A/1B/1C sequence suffix: level 1 matches A, 2 matches B, 3 matches C */
    const suffix = [...toks].map((w) => w.match(/^\d+([abc])$/)).find(Boolean);
    if (inNums.length && suffix && !candNums.length) {
      const want = { a: "1", b: "2", c: "3" }[suffix[1]];
      if (!inNums.includes(want)) return { raw, score: 0 };
    }
    const inter = [...inTokens].filter((w) => toks.has(w)).length;
    const union = new Set([...inTokens, ...toks]).size || 1;
    let score = inter / union;
    const ids = canonicalIds(raw);
    if (ids.length && ids.some((id) => inIds.has(id))) score = Math.max(score, 0.85);
    if (normalizeCourseName(raw) === normalizeCourseName(input)) score = 1;
    else if ([...inTokens].some((w) => /[a-z]/.test(w)) && [...inTokens].every((w) => toks.has(w))) score = Math.max(score, 0.6);
    return { raw, score };
  }).filter((c) => c.score >= 0.3).sort((a, b) => b.score - a.score);
  const seen = new Set(), out = [];
  for (const c of scored) { if (!seen.has(c.raw)) { seen.add(c.raw); out.push(c); } if (out.length >= 3) break; }
  return out;
}
let pendingAdd = null; /* {input, labOnly, candidates:[{raw,score}]} awaiting user confirmation */

/* ---------- diagnosis ---------- */
function diagnose(program, plannedRaw) {
  const takenIds = takenCatalogIds();
  const planned = new Set(plannedRaw || []);
  /* A course the user marked done (direct check, transcript, custom
     match) must never reappear in the roadmap. courseStatus is the
     primary record; takenRaw/canonical matching covers courses done
     under another target's naming. Lab-missing stays unmet. */
  const metOf = (raw) => labAdjustedStatus(raw, courseStatusOf(raw)) === "done" ||
    requirementMet(raw, takenIds);
  const req = program.requiredCourses.map((raw) => ({
    raw,
    met: metOf(raw),
    status: labAdjustedStatus(raw, courseStatusOf(raw)),
    planned: planned.has(raw) || (state.courseStatus && state.courseStatus[raw] === "planned")
  }));
  const rec = program.recommendedCourses.map((raw) => ({
    raw,
    met: metOf(raw),
    status: labAdjustedStatus(raw, courseStatusOf(raw)),
    planned: planned.has(raw) || (state.courseStatus && state.courseStatus[raw] === "planned")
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
  ["calc-1", "calc-2", "calc-3", "diff-eq"],
  ["calc-1", "calc-2", "linear-algebra"],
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
  const out = [];
  for (const chain of PREREQ_CHAINS) {
    for (let i = 0; i < chain.length; i++) {
      if (ids.includes(chain[i])) out.push({ chain, index: i });
    }
  }
  return out.length ? out : null;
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
    ...d.missing.map((r) => ({ raw: r.raw, kind: "required", planned: r.planned, status: r.status })),
    ...d.recommended.filter((r) => !r.met).map((r) => ({ raw: r.raw, kind: "recommended", planned: r.planned, status: r.status }))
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
      if (it.chain && p.chain) {
        for (const pc of p.chain) for (const ic of it.chain) {
          if (pc.chain === ic.chain && pc.index < ic.index) minTerm = Math.max(minTerm, p.term + 1);
        }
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
function flowHead(step, total, chapterKey, titleHtml, subHtml, backRoute, backAction) {
  const pct = Math.round((step / total) * 100);
  return `<div class="flow-head">
    <div class="flow-nav">
      <button class="back-btn" ${backAction ? `data-action="${backAction}"` : `data-action="go" data-route="${backRoute}"`} aria-label="${esc(t("back"))}">←</button>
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
function waitlistFormHtml(context, hideHead) {
  return `<div class="waitlist-form" data-context="${esc(context)}">
    ${hideHead ? "" : `<h2>${esc(t("wl_title"))}</h2>`}
    <p>${esc(t("wl_body"))}</p>
    <label class="form-label" for="wlEmail-${esc(context)}">${esc(t("wl_email_ph"))}</label>
    <input id="wlEmail-${esc(context)}" type="email" inputmode="email" autocomplete="email" placeholder="${esc(t("wl_email_ph"))}">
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
        <h1>${t("home_h1")}</h1>
      </div>
      <div class="cta-zone">
        ${pendingTarget ? `<div class="deeplink-chip" role="status">
          <span><b>${esc(t("dl_chip_label"))}</b> ${esc(pendingTarget.schoolName)}${pendingTarget.majorName ? " · " + esc(pendingTarget.majorName) : ""} ${pendingTarget.majorId ? badgeHtml(pendingTarget.verified) : ""}
          <small>${esc(t("dl_chip_note"))}</small></span>
          <button class="chip-clear" data-action="clear-deeplink">${esc(t("dl_chip_clear"))}</button>
        </div>` : ""}
        <button class="btn-primary home-start-btn" data-action="start-diagnosis">${esc(t("home_start_simple"))}</button>
        ${pendingTarget && pendingTarget.majorId ? `<button class="action-card" data-action="go" data-route="micro">
          <span class="action-text"><b>${esc(t("p2_micro_title"))}</b><small>${esc(t("p2_micro_sub"))}</small></span>
          <span class="action-arrow" aria-hidden="true">›</span></button>` : ""}
        <p class="trust-line">${esc(t("home_trust_short"))} <button class="home-text-link trust-method-link" data-action="go" data-route="method">${esc(t("home_trust_method_link"))}</button></p>
      </div>
      <section class="home-features" aria-label="${esc(t("home_feat_title"))}">
        <h2>${esc(t("home_feat_title"))}</h2>
        <div class="home-feat-grid">
          ${[["home_feat_diag_t", "home_feat_diag_d"], ["home_feat_plan_t", "home_feat_plan_d"],
             ["home_feat_roadmap_t", "home_feat_roadmap_d"], ["home_feat_whatif_t", "home_feat_whatif_d"],
             ["home_feat_rec_t", "home_feat_rec_d"], ["home_feat_explore_t", "home_feat_explore_d"]]
            .map(([tk, dk]) => `<div class="home-feat"><b>${esc(t(tk))}</b><span>${esc(t(dk))}</span></div>`).join("")}
        </div>
      </section>
    </div>
    <div class="preview-block">
      <h2>${esc(t("home_preview_title"))}</h2>
      <p class="sec-sub">${esc(t("home_preview_note"))}</p>
      <div class="course pf-card preview-card" aria-hidden="true">
        <div class="course-top"><span class="c-name">${esc(t("home_preview_school"))}</span>
          <span class="badge ok">${esc(t("pf_group_match"))}</span></div>
        <p class="preview-major">${esc(t("home_preview_major"))}</p>
        <div class="preview-gpa"><span><b>${esc(t("home_preview_gpa_mine"))}</b></span><span>${esc(t("home_preview_gpa_range"))}</span></div>
        <div class="pf-gpa-bar preview-bar"><i class="pf-gpa-range" style="left:60%;width:30%"></i><i class="pf-gpa-dot" style="left:72%"></i></div>
        <div class="preview-axis"><span>3.0</span><span>4.0</span></div>
        <p class="preview-why">${esc(t("home_preview_why"))}</p>
        <ul class="preview-ev">
          <li><span class="ev-mark ok">✓</span>${esc(t("home_preview_ev1"))}</li>
          <li><span class="ev-mark ok">✓</span>${esc(t("home_preview_ev2"))}</li>
          <li><span class="ev-mark warn">!</span>${esc(t("home_preview_ev3"))}</li>
        </ul>
        <p class="preview-risk">${esc(t("home_preview_risk"))}</p>
        <p class="preview-next">${esc(t("home_preview_next"))}</p>
      </div>
    </div>
  </div>
  <div class="home-below">
    ${pendingTarget ? "" : `<p class="home-secondary"><button class="home-text-link" data-action="start-profile">${esc(t("home_undecided_link"))} ›</button></p>`}
    ${canResume ? `<button class="action-card resume-card" data-action="resume-diagnosis">
      <span class="action-text"><b>${esc(t("home_resume"))}</b><small>${esc(t("home_resume_desc"))}</small></span>
      <span class="action-arrow" aria-hidden="true">›</span>
    </button>` : ""}
    <details class="trust-block home-trust-fold">
      <summary>${esc(t("home_trust2_title"))}</summary>
      <ul>
        <li>${esc(t("home_trust_scope", verifiedCounts()))}</li>
        <li>${esc(t("home_trust_evidence"))}</li>
        <li>${esc(t("home_trust_limits"))}</li>
      </ul>
    </details>
  </div>
  <section class="how">
    <h2>${esc(t("how_title"))}</h2>
    <div class="how-steps">
      <div class="how-step"><span class="n">1</span><div><b>${esc(t("how1_t"))}</b><p>${esc(t("how1_d"))}</p></div></div>
      <div class="how-step"><span class="n">2</span><div><b>${esc(t("how2_t"))}</b><p>${esc(t("how2_d"))}</p></div></div>
      <div class="how-step"><span class="n">3</span><div><b>${esc(t("how3_t"))}</b><p>${esc(t("how3_d"))}</p></div></div>
    </div>
  </section>
  <nav class="home-more" aria-label="${esc(t("home_more_links"))}">
    <button class="home-text-link" data-action="go" data-route="explore">${esc(t("home_explore_link"))}</button>
    <button class="home-text-link" data-action="go" data-route="pricing">${esc(t("home_pricing_link"))}</button>
    <button class="home-text-link" data-action="go" data-route="essay">${esc(t("nav_essay"))}</button>
    <button class="home-text-link" data-action="go" data-route="method">${esc(t("home_method_link"))}</button>
  </nav>`;
}

/* ---------- question flow ---------- */
function schoolOptionHtml(school) {
  const vc = verifiedMajorCount(school);
  const selected = state.schoolId === school.id;
  return `<button class="opt ${selected ? "selected" : ""}" role="radio" aria-checked="${selected}"
    data-action="select-school" data-value="${esc(school.id)}" data-search="${esc(school.name.toLowerCase())}">
    <span>${esc(school.name)}<span class="opt-sub">${esc(schoolRankLabel(school))}${vc > 0 ? " · " + esc(t("explore_verified_sub", { n: vc })) : ""}</span></span>
    ${vc > 0 ? `<span class="badge ok">${esc(t("verified_majors_exist"))}</span>` : ""}<span class="check" aria-hidden="true">✓</span>
  </button>`;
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


function sourceLinksHtml(program) {
  const list = program.sources && program.sources.length ? program.sources
    : (program.source ? [program.source] : []);
  return list.map((s, i) => `<a href="${esc(s)}" target="_blank" rel="noopener">${esc(t("official_source"))}${list.length > 1 ? " " + (i + 1) : ""}</a>`).join(" · ");
}
function verifyCardHtml(program) {
  const vars = { school: program.school.name, major: program.major.name, date: program.verifiedDate || "" };
  if (program.verified) {
    return `<div class="verify-card">
      <div class="v-title">✓ ${esc(t("verify_ok_title", vars))}</div>
      <p>${esc(t("verify_ok_body", vars))}${program.source ? `<br>${sourceLinksHtml(program)}` : ""}</p>
    </div>`;
  }
  return `<div class="verify-card warn">
    <div class="v-title">${esc(t("verify_warn_title", vars))}</div>
    <p>${esc(t("verify_warn_body", vars))}${program.source ? `<br>${sourceLinksHtml(program)}` : ""}</p>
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

/* ================= P1: core diagnosis + grade engine =================
   Grade = readiness against official requirements and published admitted
   levels, derived by cap rules (never a weighted score, never a
   probability). Grades are issued only for verified majors whose school
   has a complete verified data; everything else gets element checks. */
const WEIGHT_PROFILES = {
  uc:            { gpa: 30, required: 30, upper: 15, essay: 10, ec: 10, rec: 0,  structure: "comprehensive" },
  csu:           { gpa: 45, required: 40, upper: 10, essay: 0,  ec: 0,  rec: 0,  structure: "screening" },
  public_large:  { gpa: 35, required: 35, upper: 10, essay: 5,  ec: 5,  rec: 0,  structure: "screening" },
  public_flagship:{ gpa: 30, required: 30, upper: 15, essay: 10, ec: 10, rec: 5, structure: "holistic" },
  private_top:   { gpa: 25, required: 15, upper: 10, essay: 20, ec: 15, rec: 10, structure: "holistic" },
  private:       { gpa: 30, required: 20, upper: 10, essay: 15, ec: 10, rec: 10,  structure: "holistic" }
};
/* School verified datas. Only entries backed by official sources get
   overrides; unknown fields stay unknown and downgrade the grade. */
const SCHOOL_CONTRACTS = {
  "ucla": { weight_profile: "uc", structure: "comprehensive", essay: 10, ec: 10, rec: 0,
    residency_policy: { gate_gpa_resident: 2.4, gate_gpa_nonresident: 2.8, note: "UC minimum; CCC priority review" },
    priority_rules: { ccc_priority: true, guarantee: "TAG (participating campuses/majors)" } },
  "uc-berkeley-362f972e": { weight_profile: "uc", structure: "comprehensive", essay: 10, ec: 10, rec: 0,
    residency_policy: { gate_gpa_resident: 2.4, gate_gpa_nonresident: 2.8 },
    priority_rules: { ccc_priority: true } },
  "uc-san-diego-bc540bcb": { weight_profile: "uc", structure: "screening", essay: 5, ec: 5, rec: 0,
    residency_policy: { gate_gpa_resident: 2.4, gate_gpa_nonresident: 2.8 },
    priority_rules: { ccc_priority: true, selective_screening: true } },
  "uc-irvine-a176fec7": { weight_profile: "uc", structure: "comprehensive", essay: 5, ec: 5, rec: 0,
    residency_policy: { gate_gpa_resident: 2.4, gate_gpa_nonresident: 2.8 },
    priority_rules: { ccc_priority: true, guarantee: "TAG" } },
  "uc-davis": { weight_profile: "uc", structure: "comprehensive", essay: 10, ec: 10, rec: 0,
    residency_policy: { gate_gpa_resident: 2.4, gate_gpa_nonresident: 2.8 }, priority_rules: { ccc_priority: true, guarantee: "TAG" } },
  "uc-santa-barbara": { weight_profile: "uc", structure: "comprehensive", essay: 10, ec: 10, rec: 0,
    residency_policy: { gate_gpa_resident: 2.4, gate_gpa_nonresident: 2.8 }, priority_rules: { ccc_priority: true, guarantee: "TAG" } },
  "uc-santa-cruz": { weight_profile: "uc", structure: "comprehensive", essay: 10, ec: 10, rec: 0,
    residency_policy: { gate_gpa_resident: 2.4, gate_gpa_nonresident: 2.8 }, priority_rules: { ccc_priority: true, guarantee: "TAG" } },
  "uc-riverside": { weight_profile: "uc", structure: "comprehensive", essay: 10, ec: 10, rec: 0,
    residency_policy: { gate_gpa_resident: 2.4, gate_gpa_nonresident: 2.8 }, priority_rules: { ccc_priority: true, guarantee: "TAG" } },
  "uc-merced": { weight_profile: "uc", structure: "comprehensive", essay: 10, ec: 10, rec: 0,
    residency_policy: { gate_gpa_resident: 2.4, gate_gpa_nonresident: 2.8 }, priority_rules: { ccc_priority: true, guarantee: "TAG" } },
  "georgia-tech-776cb90e": { weight_profile: "public_flagship", structure: "screening", essay: 5, ec: 5, rec: 0,
    residency_policy: { gate_gpa: 3.0, gate_gpa_eng_comp: 3.3, note: "Residency among largest factors (official)" },
    priority_rules: { residency_priority_official: true } },
  "university-of-michigan-cc40378b": { weight_profile: "public_flagship", structure: "holistic", essay: 15, ec: 10, rec: 5, competitive_gpa_eng: 3.0, residency_policy: {}, priority_rules: {} },
  "unc-chapel-hill-d480815f": { weight_profile: "public_flagship", structure: "holistic", essay: 15, ec: 10, rec: 10,
    residency_policy: { freshman_only_rules: ["NC resident 82% cap is freshman-only, not transfer"] },
    priority_rules: { guarantee: "C-STEP (NC CC)" } },
  "university-of-virginia-uva-d1b41986": { weight_profile: "public_flagship", structure: "holistic", essay: 15, ec: 10, rec: 5,
    residency_policy: {}, priority_rules: { guarantee: "VCCS guaranteed admission (conditions apply)" } },
  "university-of-texas-at-austin-ed8d09cf": { weight_profile: "public_flagship", structure: "holistic", essay: 12, ec: 10, rec: 0,
    residency_policy: { freshman_only_rules: ["Texas Top 10% auto-admit and 90% resident structure are freshman-only"] }, priority_rules: {} },
  "uiuc-766d754c": { weight_profile: "public_flagship", structure: "holistic", essay: 12, ec: 10, rec: 0,
    residency_policy: {}, priority_rules: { residency_priority_official: true } },
  "uw-madison-951baa16": { weight_profile: "public_flagship", structure: "holistic", essay: 12, ec: 10, rec: 0, residency_policy: {}, priority_rules: {} },
  "ohio-state-university-58aaadd5": { weight_profile: "public_large", structure: "screening", essay: 0, ec: 5, rec: 0, residency_policy: {}, priority_rules: {} },
  "arizona-state-university-4e79aa20": { weight_profile: "public_large", structure: "screening", essay: 5, ec: 5, rec: 0, residency_policy: {}, priority_rules: {} },
  "michigan-state-university-f9a5c361": { weight_profile: "public_large", structure: "screening", essay: 5, ec: 5, rec: 0,
    residency_policy: { gate_gpa: 2.5 }, priority_rules: {} },
  "harvard-university-cdd16461": { weight_profile: "private_top", structure: "holistic", essay: 20, ec: 15, rec: 10, sat_required: true, residency_policy: {}, priority_rules: {} },
  "mit-7abc1a23": { weight_profile: "private_top", structure: "holistic", essay: 20, ec: 15, rec: 10, residency_policy: {}, priority_rules: {} },
  "stanford-university-269fc60a": { weight_profile: "private_top", structure: "holistic", essay: 20, ec: 15, rec: 10, residency_policy: {}, priority_rules: {} },
  "yale-university-af30ac76": { weight_profile: "private_top", structure: "holistic", essay: 20, ec: 15, rec: 10, residency_policy: {}, priority_rules: {} }
};
const PRIVATE_TOP_IDS = new Set(["columbia-university-fafc3474","cornell-university-30aa90f4","northwestern-university-4a946cb3","university-of-chicago-f7a9cb32","university-of-notre-dame-e9fb210a","vanderbilt-university-b8a7c293","carnegie-mellon-university-3ce86f57","johns-hopkins-university-6f689cc1","california-institute-of-technology-80ddec2a","duke-university-296f426b","rice-university-b1fd17d1","washington-university-in-st-louis-washu-e309faa1","usc-university-of-southern-california-608be272","boston-college-76a3e937"]);
const PRIVATE_IDS = new Set(["new-york-university-4665a194","stevens-institute-of-technology-81d6689e","worcester-polytechnic-institute-169dc5bf","rensselaer-polytechnic-institute-837c9cb0","university-of-rochester-87b71d5f","northeastern-university-56c02dd8","boston-university-d78d362e","drexel-university-5a6b7c8d"]);
const PUBLIC_LARGE_IDS = new Set(["texas-a-m-6e734225","penn-state-f1c5c43f","virginia-tech-d6de387d","purdue-39671bc6","university-of-florida-9e7ab214","university-of-maryland-college-park-umd-6f986a9a","university-of-minnesota-twin-cities-0222c69b","rutgers-university-fb5dfe1c","university-of-colorado-boulder-c326b5a0","cal-poly-san-luis-obispo-060450c5","stony-brook-university-6ae372f8","university-of-georgia-9fd24e81","university-at-buffalo-3cd4e2a8","north-carolina-state-university-1b2c3d4e","university-of-pittsburgh-4e7a892b","university-of-utah-1b3c5d7e","iowa-state-university-7a8b9c0d","university-of-washington-2fde0bf4"]);
function contractFor(schoolId) {
  if (SCHOOL_CONTRACTS[schoolId]) return SCHOOL_CONTRACTS[schoolId];
  if (PRIVATE_TOP_IDS.has(schoolId)) return { weight_profile: "private_top", structure: "holistic", residency_policy: {}, priority_rules: {} };
  if (PRIVATE_IDS.has(schoolId)) return { weight_profile: "private", structure: "holistic", residency_policy: {}, priority_rules: {} };
  if (PUBLIC_LARGE_IDS.has(schoolId)) return { weight_profile: "public_large", structure: "screening", residency_policy: {}, priority_rules: {} };
  return null; /* unknown profile: no grade */
}
function weightsFor(contract) {
  const base = WEIGHT_PROFILES[contract.weight_profile] || WEIGHT_PROFILES.public_large;
  return { ...base,
    essay: contract.essay !== undefined ? contract.essay : base.essay,
    ec: contract.ec !== undefined ? contract.ec : base.ec,
    rec: contract.rec !== undefined ? contract.rec : base.rec,
    structure: contract.structure || base.structure };
}
function parseAdmitGpaRange(schoolId) {
  const stats = statsFor(schoolId);
  if (!stats) return null;
  const raw = String(stats.avgGpa || "");
  if (/미공개|undisclosed/i.test(raw)) return null;
  const m = raw.match(/(\d\.\d{1,2})\s*[-–]\s*(\d\.\d{1,2})/);
  if (m) return { lo: parseFloat(m[1]), hi: parseFloat(m[2]), label: m[1] + "–" + m[2], source: cleanStatValue(stats.source) };
  /* A published median/average alone is not a range. Half of admitted
     students are below the median, so it must not act as a floor. */
  return null;
}
function gpaNumeric() {
  if (state.gpaExact !== null && state.gpaExact !== undefined && state.gpaExact !== "") {
    const v = parseFloat(state.gpaExact);
    if (!isNaN(v)) return v;
  }
  const mid = { "3.8+": 3.9, "3.5-3.8": 3.65, "3.2-3.5": 3.35, "3.2-": 3.0 };
  return mid[state.gpa] !== undefined ? mid[state.gpa] : null;
}
function courseStatusOf(raw) {
  if (state.courseStatus && state.courseStatus[raw]) return state.courseStatus[raw];
  if (state.takenRaw.has(raw)) return "done";
  const subs = expandRangeRaw(raw);
  if (subs) {
    const st = subs.map((sub) => courseStatusOf(sub));
    if (st.every((x) => x === "done")) return "done";
    if (st.some((x) => x === "missing")) return "missing";
    if (st.every((x) => x === "done" || x === "planned") && st.some((x) => x === "planned")) return "planned";
    if (st.some((x) => x)) return "unknown";
    return null;
  }
  /* canonical reuse: a done course from another target satisfies this raw */
  const ids = canonicalIds(raw);
  if (ids.length) {
    const takenIds = takenCatalogIds();
    if (ids.some((id) => takenIds.has(id))) return "done";
  }
  const target = state.targets[state.currentTarget];
  if (target && target.planned && target.planned.includes(raw)) return "planned";
  return null; /* unanswered = unconfirmed, never assumed missing */
}
function setCourseStatus(raw, status) {
  if (!state.courseStatus) state.courseStatus = {};
  state.courseStatus[raw] = status;
  if (status === "done") state.takenRaw.add(raw); else state.takenRaw.delete(raw);
  const target = state.targets[state.currentTarget];
  if (target) {
    target.planned = (target.planned || []).filter((r) => r !== raw);
    if (status === "planned") target.planned.push(raw);
  }
  saveState();
}
function termsLeft() {
  const target = { "2027-fall": [2027, 8], "2028-spring": [2028, 0], "2028-fall": [2028, 8] }[state.targetTerm];
  if (!target) return null;
  const now = new Date();
  const months = (target[0] - now.getFullYear()) * 12 + (target[1] - now.getMonth());
  return Math.max(0, Math.ceil(months / 4)); /* spring+summer before fall */
}
const GRADE_ORDER = ["A", "B", "C", "D", "E"];
function capGrade(grade, cap) {
  return GRADE_ORDER.indexOf(grade) < GRADE_ORDER.indexOf(cap) ? cap : grade;
}

/* Competitiveness upper courses by major field, used only when the school
   publishes no official recommended list. These are general major-prep
   depth signals (what admitted students typically bring), never official
   requirements — always labeled as such wherever shown. */
const SUGGESTED_UPPER = {
  cs: ["Discrete Mathematics", "Data Structures", "Linear Algebra", "Probability and Statistics"],
  data: ["Linear Algebra", "Probability", "Introduction to Statistics", "Data Structures"],
  eng: ["Differential Equations", "Linear Algebra", "Statics", "Probability and Statistics"],
  math: ["Linear Algebra", "Differential Equations", "Discrete Mathematics", "Introduction to Mathematical Proof"],
  biz: ["Microeconomics", "Macroeconomics", "Financial Accounting", "Business Statistics"],
  bio: ["Organic Chemistry", "Microbiology", "Genetics", "Statistics"],
  psych: ["Research Methods in Psychology", "Statistics", "Developmental Psychology", "Abnormal Psychology"],
  phys: ["Modern Physics", "Differential Equations", "Linear Algebra", "Probability and Statistics"],
  chem: ["Organic Chemistry", "Quantitative Analysis", "Biochemistry", "Statistics"],
  hum: ["Research Methods", "Statistics", "Academic Research Writing"]
};
const SUGGESTED_UPPER_BY_NAME = [
  [/political science/i, ["Comparative Politics", "International Relations", "Political Theory", "Research Methods"]],
  [/sociology/i, ["Social Theory", "Research Methods", "Statistics", "Social Inequality"]],
  [/communication|media/i, ["Media Theory", "Research Methods", "Statistics", "Public Speaking"]],
  [/history/i, ["Historiography", "Research Methods", "Academic Research Writing"]],
  [/^english|literature/i, ["Literary Theory", "Academic Research Writing", "Shakespeare"]],
  [/philosophy/i, ["Logic", "Ethics", "History of Philosophy", "Academic Research Writing"]],
  [/climate|earth|environmental science|geology/i, ["Earth System Science", "Statistics", "Geographic Information Systems", "Research Methods"]],
  [/aeronautics|astronautics|aerospace/i, ["Differential Equations", "Linear Algebra", "Statics", "Probability and Statistics"]]
];
/* Major-specific EC advantage: what counts as a strong, major-connected
   activity differs by field (lab research for bio, projects/competitions
   for CS, internships/cases for business...). Guidance only — general
   advising knowledge, never a school requirement. Sourcing design:
   hidden_files/ec-upper-data-sourcing-2026-12-27.md */
const EC_PREFERRED_CATS = {
  cs: ["research", "competition", "work"], data: ["research", "competition", "work"],
  eng: ["research", "club", "work", "competition"], math: ["research", "tutor", "competition"],
  biz: ["work", "competition", "club"], bio: ["research", "volunteer", "competition"],
  psych: ["research", "volunteer", "tutor"], phys: ["research", "tutor", "competition"],
  chem: ["research", "tutor", "competition"], hum: ["volunteer", "club", "tutor"]
};
const EC_GUIDE = {
  ko: { cs: "이 전공에서는 개인 프로젝트, 해커톤·대회, 연구실, 개발 인턴처럼 결과물이 남는 활동이 강해요.",
    data: "이 전공에서는 데이터 분석 프로젝트, 통계 연구, 분석 대회처럼 숫자로 보여줄 수 있는 활동이 강해요.",
    eng: "이 전공에서는 설계 프로젝트, 연구실, 제작 동아리, 엔지니어링 인턴처럼 만들고 검증한 활동이 강해요.",
    math: "이 전공에서는 수학 연구, 튜터링, 수학 대회, 증명·분석 프로젝트가 강해요.",
    biz: "이 전공에서는 인턴, 창업·케이스 대회, 재무·마케팅 프로젝트처럼 현장 경험이 강해요.",
    bio: "이 전공에서는 연구실 경험, 병원·봉사, 과학 대회처럼 실험과 현장 경험이 강해요.",
    psych: "이 전공에서는 연구실 조교, 상담·봉사, 데이터 분석 경험이 강해요.",
    phys: "이 전공에서는 연구실 경험, 물리 튜터링, 과학 대회가 강해요.",
    chem: "이 전공에서는 연구실 경험, 화학 튜터링, 과학 대회가 강해요.",
    hum: "이 전공에서는 글쓰기·연구, 봉사, 학생회처럼 주제와 연결된 활동이 강해요." },
  en: { cs: "For this major, activities with a tangible result are strongest: personal projects, hackathons/competitions, research labs, dev internships.",
    data: "For this major, activities you can show in numbers are strongest: data projects, statistics research, analytics competitions.",
    eng: "For this major, building and testing things is strongest: design projects, research labs, maker clubs, engineering internships.",
    math: "For this major, math research, tutoring, math competitions, and proof/analysis projects are strongest.",
    biz: "For this major, field experience is strongest: internships, startup/case competitions, finance or marketing projects.",
    bio: "For this major, lab and field experience is strongest: research labs, hospital volunteering, science competitions.",
    psych: "For this major, research assistant work, counseling/volunteering, and data analysis experience are strongest.",
    phys: "For this major, research labs, physics tutoring, and science competitions are strongest.",
    chem: "For this major, research labs, chemistry tutoring, and science competitions are strongest.",
    hum: "For this major, topic-connected activities are strongest: writing/research, volunteering, student government." },
  zh: { cs: "该专业最有力的是有成果的活动：个人项目、黑客松/竞赛、研究室、开发实习。",
    data: "该专业最有力的是能用数字展示的活动：数据分析项目、统计研究、分析竞赛。",
    eng: "该专业最有力的是动手制作与验证：设计项目、研究室、制作社团、工程实习。",
    math: "该专业最有力的是数学研究、辅导、数学竞赛、证明/分析项目。",
    biz: "该专业最有力的是现场经验：实习、创业/案例竞赛、财务或营销项目。",
    bio: "该专业最有力的是实验与现场经验：研究室、医院志愿服务、科学竞赛。",
    psych: "该专业最有力的是研究助理、咨询/志愿服务、数据分析经验。",
    phys: "该专业最有力的是研究室、物理辅导、科学竞赛。",
    chem: "该专业最有力的是研究室、化学辅导、科学竞赛。",
    hum: "该专业最有力的是与主题相关的活动：写作/研究、志愿服务、学生会。" }
};
function ecGuideFor(program) {
  const cat = majorCategoryOf(program.major.name);
  return cat && EC_GUIDE[lang] ? EC_GUIDE[lang][cat] || "" : "";
}
function majorCategoryOf(majorName) {
  const name = majorName || "";
  if (/aeronautics|astronautics|nuclear|earth systems/i.test(name)) return "eng";
  if (/climate|meteorology/i.test(name)) return "hum";
  if (/nursing/i.test(name)) return "bio";
  if (/physics/i.test(name) && !/engineering/i.test(name)) return "phys";
  if (/chemistry/i.test(name) && !/engineering|biochem/i.test(name)) return "chem";
  for (const cat of Object.keys(SUGGESTED_UPPER)) {
    if ((CAT_PATTERNS[cat] || []).some((re) => re.test(name))) return cat;
  }
  return null;
}
function suggestedUpperCourses(program) {
  if (program.recommendedCourses.length) return [];
  const byName = SUGGESTED_UPPER_BY_NAME.find(([re]) => re.test(program.major.name || ""));
  const cat = majorCategoryOf(program.major.name);
  const list = byName ? byName[1] : cat ? SUGGESTED_UPPER[cat] : [];
  if (!list.length) return [];
  const taken = new Set([...program.requiredCourses, ...program.recommendedCourses]
    .flatMap((raw) => [normalizeText(raw), ...canonicalIds(raw)]));
  return list.filter((name) =>
    !taken.has(normalizeText(name)) && !canonicalIds(name).some((id) => taken.has(id)));
}

/* ---------- English requirement gate (2026-12-28) ----------
   Structured only from English lines already verified in
   transfer-stats.js advisingNote (official-source checks, Dec 2026).
   Schools absent here have no verified English line in our data:
   their minimum is never invented — the gate stays "official check
   needed". kind: min = stated minimum, rec_req = score must be
   submitted but the level is recommended/typical, rec_opt = test
   recommended but not required, not_req = test not required,
   comp_only = composition courses only, req_unverified = test
   required but the score standard is not in our verified data.
   compWaiver "two" only where the verified line explicitly lets
   composition coursework replace the test; "possible" where a
   composition route is mentioned with extra conditions we cannot
   confirm from the inputs. Anything else: composition completion
   alone never clears the gate. */
const ENGLISH_REQUIREMENTS = {
  "university-of-washington-2fde0bf4": { kind: "min", toeflOld: 76, toeflNew: 4.0, ielts: 6.0, det: 110, verified: "2026-12-18" },
  "university-of-michigan-cc40378b": { kind: "rec_req", toeflOld: 100, toeflNew: 5, ielts: 7.0, notAccepted: ["det"], subscores: true, verified: "2026-12-17" },
  "columbia-university-fafc3474": { kind: "min", toeflOld: 105, toeflNew: 5.5, ielts: 7.5, det: 135, verified: "2026-12-18" },
  "ohio-state-university-58aaadd5": { kind: "min", toeflOld: 79, toeflNew: 4.0, ielts: 6.5, det: 120, verified: "2026-12-20" },
  "uiuc-766d754c": { kind: "min", toeflOld: 100, toeflNew: 5.0, ielts: 7.5, det: 130, verified: "2026-12-18" },
  "new-york-university-4665a194": { kind: "rec_req", toeflOld: 100, toeflNew: 5.0, ielts: 7.5, det: 135, verified: "2026-12-19" },
  "texas-a-m-6e734225": { kind: "min", toeflOld: 80, toeflNew: 4.5, ielts: 6.0, unknownTests: ["det"], subscores: true, verified: "2026-12-20" },
  "uc-san-diego-bc540bcb": { kind: "min", toeflOld: 83, toeflNew: 4.5, ielts: 7.0, det: 115, compWaiver: "two", verified: "2026-12-17" },
  "uc-irvine-a176fec7": { kind: "min", toeflOld: 80, toeflNew: 4.5, ielts: 6.5, det: 115, compWaiver: "two", verified: "2026-12-17" },
  "cornell-university-30aa90f4": { kind: "min", toeflOld: 100, toeflNew: 5.0, ielts: 7.5, det: 130, verified: "2026-12-19" },
  "uw-madison-951baa16": { kind: "min", toeflOld: 80, toeflNew: 4.5, ielts: 6.5, det: 115, compWaiver: "possible", verified: "2026-12-19" },
  "university-of-texas-at-austin-ed8d09cf": { kind: "min", toeflOld: 79, ielts: 6.5, det: 115, verified: "2026-12-18" },
  "purdue-39671bc6": { kind: "min", toeflOld: 88, toeflNew: 4.5, ielts: 6.5, det: 115, subscores: true, verified: "2026-12-19" },
  "georgia-tech-776cb90e": { kind: "comp_only", compWaiver: "two", verified: "2026-12-17" },
  "uc-berkeley-362f972e": { kind: "min", toeflOld: 90, toeflNew: 4.5, ielts: 6.5, det: 115, compWaiver: "possible", verified: "2026-12-17" },
  "penn-state-f1c5c43f": { kind: "min", toeflOld: 80, toeflNew: 4.5, ielts: 6.5, det: 120, compWaiver: "possible", verified: "2026-12-20" },
  "virginia-tech-d6de387d": { kind: "min", toeflOld: 80, toeflNew: 4.5, ielts: 6.5, det: 115, compWaiver: "possible", subscores: true, verified: "2026-12-20" },
  "university-of-virginia-uva-d1b41986": { kind: "not_req", note: "strong", verified: "2026-12-18" },
  "washington-university-in-st-louis-washu-e309faa1": { kind: "rec_req", toeflOld: 100, toeflNew: 5.0, ielts: 7.0, det: 130, verified: "2026-12-23" },
  "unc-chapel-hill-d480815f": { kind: "rec_req", toeflOld: 100, toeflNew: 5, ielts: 7.5, det: 130, verified: "2026-12-19" },
  "mit-7abc1a23": { kind: "rec_opt", toeflOld: 90, toeflNew: 5, ielts: 7.0, det: 120, verified: "2026-12-23" },
  "stanford-university-269fc60a": { kind: "not_req", verified: "2026-12-23" },
  "yale-university-af30ac76": { kind: "rec_req", toeflOld: 100, toeflNew: 5, ielts: 7.0, det: 120, verified: "2026-12-23" },
  "harvard-university-cdd16461": { kind: "not_req", verified: "2026-12-23" },
  "northwestern-university-4a946cb3": { kind: "rec_req", noMinTests: ["toefl", "ielts", "det"], verified: "2026-12-24" },
  "university-of-chicago-f7a9cb32": { kind: "not_req", note: "typical", toeflOld: 100, toeflNew: 5.0, ielts: 7.0, det: 135, scoresLabel: "TOEFL 100+ (5.0+) · IELTS 7.0+ · Duolingo 135+", verified: "2026-12-24" },
  "university-of-notre-dame-e9fb210a": { kind: "rec_req", toeflOld: 100, ielts: 7.5, det: 125, unknownTests: ["pte"], verified: "2026-12-24" },
  "duke-university-296f426b": { kind: "rec_opt", toeflOld: 100, toeflNew: 5.0, ielts: 7.0, det: 130, verified: "2026-12-24" },
  "rice-university-b1fd17d1": { kind: "min", toeflOld: 100, toeflNew: 5.0, ielts: 7.0, det: 130, verified: "2026-12-24" },
  "stevens-institute-of-technology-81d6689e": { kind: "min", toeflOld: 80, toeflNew: 4, ielts: 6.0, det: 105, pte: 53, verified: "2026-12-25" },
  "worcester-polytechnic-institute-169dc5bf": { kind: "rec_req", toeflOld: 90, ielts: 7.0, det: 125, subscores: true, verified: "2026-12-25" },
  "rensselaer-polytechnic-institute-837c9cb0": { kind: "min", toeflOld: 88, toeflNew: 4.5, ielts: 6.5, det: 115, pte: 59, verified: "2026-12-25" },
  "michigan-state-university-f9a5c361": { kind: "min", toeflOld: 79, toeflNew: 4.0, ielts: 6.5, unknownTests: ["det"], subscores: true, verified: "2026-12-25" },
  "boston-college-76a3e937": { kind: "rec_req", toeflOld: 100, toeflNew: 5.0, ielts: 7.5, det: 130, verified: "2026-12-25" },
  "university-of-rochester-87b71d5f": { kind: "rec_opt", toeflOld: 100, toeflNew: 5, ielts: 7.5, det: 130, verified: "2026-12-26" },
  "university-of-maryland-college-park-umd-6f986a9a": { kind: "min", toeflOld: 95, toeflNew: 5, ielts: 7.0, det: 120, verified: "2026-12-21" },
  "university-of-minnesota-twin-cities-0222c69b": { kind: "min", toeflOld: 79, ielts: 6.5, det: 110, pte: 59, verified: "2026-12-26" },
  "rutgers-university-fb5dfe1c": { kind: "min", toeflOld: 79, toeflNew: 4.5, ielts: 6.5, det: 115, pte: 53, verified: "2026-12-26" },
  "university-of-colorado-boulder-c326b5a0": { kind: "min", toeflOld: 80, toeflNew: 4.0, ielts: 6.5, det: 115, verified: "2026-12-26" },
  "usc-university-of-southern-california-608be272": { kind: "rec_req", toeflOld: 100, toeflNew: 5, ielts: 7.0, unknownTests: ["det"], subscores: true, verified: "2026-12-21" },
  "northeastern-university-56c02dd8": { kind: "rec_opt", note: "middle", toeflOld: 102, toeflNew: 5.0, ielts: 7.5, det: 130, scoresLabel: "TOEFL 102–110 · IELTS 7.5–8.0 · Duolingo 130–140", verified: "2026-12-21" },
  "boston-university-d78d362e": { kind: "min", ielts: 7.0, unknownTests: ["toefl", "det"], verified: "2026-12-26" },
  "cal-poly-san-luis-obispo-060450c5": { kind: "min", toeflOld: 80, toeflNew: 4.5, ielts: 6.5, det: 115, verified: "2026-12-27" },
  "university-of-pittsburgh-4e7a892b": { kind: "req_unverified", unknownTests: ["toefl", "ielts", "det"], verified: "2026-12-27" },
  "university-of-utah-1b3c5d7e": { kind: "min", toeflOld: 80, toeflNew: 4.5, ielts: 6.5, det: 110, verified: "2026-12-22" },
  "drexel-university-5a6b7c8d": { kind: "min", toeflOld: 79, ielts: 6.5, compWaiver: "possible", verified: "2026-12-27" },
  "iowa-state-university-7a8b9c0d": { kind: "min", toeflOld: 71, toeflNew: 4.0, ielts: 6.0, det: 105, subscores: true, verified: "2026-12-22" },
  "uc-davis": { kind: "min", toeflOld: 80, toeflNew: 4.5, ielts: 6.5, det: 115, compWaiver: "two", verified: "2026-12-20" },
  "uc-santa-barbara": { kind: "min", toeflOld: 80, toeflNew: 4.5, ielts: 6.5, det: 115, compWaiver: "two", verified: "2026-12-21" },
  "uc-santa-cruz": { kind: "min", toeflNew: 4.5, ielts: 6.5, det: 115, compWaiver: "two", verified: "2026-12-21" },
  "uc-riverside": { kind: "min", toeflNew: 4.5, ielts: 6.5, det: 115, compWaiver: "two", verified: "2026-12-22" },
  "uc-merced": { kind: "min", toeflNew: 4.5, ielts: 6.5, det: 115, compWaiver: "two", verified: "2026-12-22" },
  "vanderbilt-university-b8a7c293": { kind: "rec_req", toeflNew: 5, ielts: 7.0, det: 130, verified: "2026-12-27" },
  "university-of-florida-9e7ab214": { kind: "min", toeflOld: 80, ielts: 6.0, verified: "2026-12-22" },
  "carnegie-mellon-university-3ce86f57": { kind: "min", toeflOld: 102, toeflNew: 5, ielts: 7.5, det: 135, verified: "2026-12-27" },
  "johns-hopkins-university-6f689cc1": { kind: "rec_opt", toeflNew: 5, ielts: 7.0, det: 120, subscores: true, verified: "2026-12-28" },
  "california-institute-of-technology-80ddec2a": { kind: "min", toeflOld: 100, toeflNew: 5, ielts: 7.0, det: 130, subscores: true, verified: "2026-12-28" },
  "arizona-state-university-4e79aa20": { kind: "min", toeflOld: 61, toeflNew: 3.5, ielts: 6.0, det: 95, pte: 53, verified: "2026-12-28" },
  "stony-brook-university-6ae372f8": { kind: "min", toeflOld: 80, toeflNew: 4, ielts: 6.5, det: 105, pte: 53, compWaiver: "possible", verified: "2026-12-28" },
  "university-of-georgia-9fd24e81": { kind: "min", toeflOld: 80, ielts: 6.5, unknownTests: ["det", "pte"], compWaiver: "possible", verified: "2026-12-28" },
  "university-at-buffalo-3cd4e2a8": { kind: "min", toeflOld: 70, toeflNew: 4, ielts: 6.0, det: 105, pte: 50, compWaiver: "possible", verified: "2026-12-29" },
  "north-carolina-state-university-1b2c3d4e": { kind: "min", toeflOld: 80, toeflNew: 4.5, ielts: 6.5, det: 110, pte: 58, subscores: true, verified: "2026-12-29" }
};
const ENG_TEST_LABEL = { toefl: "TOEFL", ielts: "IELTS", det: "Duolingo", pte: "PTE" };
function englishApplicability() {
  if (state.residency === "intl" || state.from === "kr" || state.visa === "f1") return "intl";
  if (state.residency === "in" || state.residency === "out" || state.visa === "none") return "domestic";
  return "unknown"; /* residency unknown/unanswered: never assume domestic */
}
/* Parse "TOEFL 95", "IELTS 6.5", "Duolingo 120", "DET 115", "PTE 59",
   including several scores in one field. A bare number or free text
   without a test name is unparseable on purpose: the test kind is
   unclear, so the gate must stay unknown. TOEFL scores of 6 or below
   are read on the new 1-6 scale, above 6 on the old 0-120 scale. */
function parseEnglishScores(text) {
  const raw = String(text || "").trim();
  if (!raw) return { entered: false, scores: [], unparsed: false };
  const nameOf = (n) => ({ "토플": "toefl", "아이엘츠": "ielts", "듀오링고": "det",
    duolingo: "det" }[n.toLowerCase()] || n.toLowerCase());
  const validScore = (test, value) => {
    if (test === "toefl") {
      /* New scale 1-6 in half steps, old scale integers from 10.
         Values in between (e.g. TOEFL 7) match neither scale. */
      return (value >= 1 && value <= 6 && Number.isInteger(value * 2)) ||
             (value >= 10 && value <= 120 && Number.isInteger(value));
    }
    if (test === "ielts") return value >= 0 && value <= 9 && Number.isInteger(value * 2);
    if (test === "det") return value >= 10 && value <= 160;
    return value >= 10 && value <= 90; /* pte */
  };
  const scores = [], seen = new Set();
  const add = (name, numText) => {
    const test = nameOf(name), value = parseFloat(numText);
    const key = test + ":" + value;
    if (!validScore(test, value) || seen.has(key)) return;
    seen.add(key);
    scores.push({ test, value, label: ENG_TEST_LABEL[test] + " " + numText });
  };
  let m;
  const fwd = /(toefl|ielts|duolingo|det|pte|토플|아이엘츠|듀오링고)\D{0,12}?(\d+(?:\.\d+)?)/gi;
  while ((m = fwd.exec(raw)) !== null) add(m[1], m[2]);
  const rev = /(\d+(?:\.\d+)?)\s*(toefl|ielts|duolingo|det|pte|토플|아이엘츠|듀오링고)/gi;
  while ((m = rev.exec(raw)) !== null) add(m[2], m[1]);
  return { entered: true, scores, unparsed: scores.length === 0 };
}
function engScoreFmt(test, v) {
  return test === "ielts" || (test === "toefl" && v <= 6) ? Number(v).toFixed(1) : String(v);
}
function englishMinFor(req, score) {
  if (!req) return null;
  if (score.test === "toefl") {
    if (score.value <= 6) return req.toeflNew !== undefined ? { min: req.toeflNew, label: "TOEFL " + engScoreFmt("toefl", req.toeflNew) } : null;
    return req.toeflOld !== undefined ? { min: req.toeflOld, label: "TOEFL " + req.toeflOld } : null;
  }
  const v = req[score.test];
  return v !== undefined ? { min: v, label: ENG_TEST_LABEL[score.test] + " " + engScoreFmt(score.test, v) } : null;
}
function englishScoresLabel(req) {
  if (!req) return "";
  if (req.scoresLabel) return req.scoresLabel;
  const parts = [];
  if (req.toeflOld !== undefined) parts.push("TOEFL " + req.toeflOld + (req.toeflNew !== undefined ? " (" + engScoreFmt("toefl", req.toeflNew) + ")" : ""));
  else if (req.toeflNew !== undefined) parts.push("TOEFL " + engScoreFmt("toefl", req.toeflNew));
  if (req.ielts !== undefined) parts.push("IELTS " + engScoreFmt("ielts", req.ielts));
  if (req.det !== undefined) parts.push("Duolingo " + req.det);
  if (req.pte !== undefined) parts.push("PTE " + req.pte);
  return parts.join(" · ");
}
/* Returns the English gate verdict. status: ok | fail | unknown | na.
   incomplete = the judgment must be presented as unfinished
   (missing/unparsed score, unverified requirement, unknown
   residency, or a composition waiver that needs an official check). */
function englishGateFor(schoolId) {
  const applicability = englishApplicability();
  const req = ENGLISH_REQUIREMENTS[schoolId] || null;
  const parsed = parseEnglishScores(state.testScore);
  const base = { applicability, req, parsed, comp: state.comp || null, schoolId,
    status: "unknown", incomplete: true, reasonKey: null, vars: {}, nextKey: null };
  if (applicability === "domestic") {
    return { ...base, status: "na", incomplete: false, reasonKey: "eng_domestic_na" };
  }
  const compTwo = state.comp === "two";
  /* Judge the entered scores against the verified standard first;
     residency-unknown then overlays its own incompleteness. */
  let judged = null;
  if (!req) {
    judged = { status: "unknown", reasonKey: "reason_eng_unverified", nextKey: "eng_next_check_official" };
  } else if (req.kind === "not_req") {
    const belowTypical = parsed.scores.map((sc) => ({ sc, mm: englishMinFor(req, sc) }))
      .find((x) => x.mm && x.sc.value < x.mm.min);
    judged = belowTypical
      ? { status: "ok", incomplete: false, reasonKey: "reason_eng_rec_below_info",
          vars: { score: belowTypical.sc.label, min: belowTypical.mm.label } }
      : { status: "ok", incomplete: false, reasonKey: "reason_eng_not_required" };
  } else if (req.kind === "comp_only") {
    if (compTwo) judged = { status: "ok", incomplete: false, reasonKey: "reason_eng_comp_waiver_ok" };
    else if (state.comp === "one" || state.comp === "none")
      judged = { status: "fail", incomplete: false, reasonKey: "reason_eng_comp_only", nextKey: "eng_next_take" };
    else judged = { status: "unknown", reasonKey: "reason_eng_comp_only", nextKey: "eng_next_enter" };
  } else if (compTwo && req.compWaiver === "two") {
    judged = { status: "ok", incomplete: false, reasonKey: "reason_eng_comp_waiver_ok" };
  } else if (parsed.scores.length) {
    let pass = null, below = null, unknownTest = null, noMinPass = null;
    for (const sc of parsed.scores) {
      if ((req.notAccepted || []).includes(sc.test)) { unknownTest = sc; continue; }
      if ((req.noMinTests || []).includes(sc.test)) { noMinPass = sc; continue; }
      const mm = englishMinFor(req, sc);
      if (!mm) { unknownTest = sc; continue; }
      if (sc.value >= mm.min) pass = { sc, mm };
      else below = { sc, mm };
    }
    if (pass) {
      judged = req.kind === "min"
        ? { status: "ok", incomplete: false, reasonKey: "reason_eng_meets", vars: { score: pass.sc.label, min: pass.mm.label } }
        : { status: "ok", incomplete: false, reasonKey: "reason_eng_recommended_meets", vars: { score: pass.sc.label, min: pass.mm.label } };
    } else if (noMinPass) {
      judged = { status: "ok", incomplete: false, reasonKey: "reason_eng_no_min_submitted", vars: { score: noMinPass.label } };
    } else if (below) {
      if (req.kind === "min" && compTwo) {
        /* A composition waiver might still save this — unverified here,
           so unknown, never a confirmed pass or a hard fail. */
        judged = { status: "unknown", reasonKey: "reason_eng_comp_waiver_unknown", nextKey: "eng_next_check_official",
          vars: { score: below.sc.label, min: below.mm.label } };
      } else if (req.kind === "min") {
        judged = { status: "fail", incomplete: false, reasonKey: "reason_eng_below_min", nextKey: "eng_next_retake",
          vars: { score: below.sc.label, min: below.mm.label } };
      } else if (req.kind === "rec_opt") {
        /* Test is optional: a below-recommended score is information
           only — never an incomplete judgment or a grade cap. */
        judged = { status: "ok", incomplete: false, reasonKey: "reason_eng_rec_below_info",
          nextKey: "eng_next_rec_opt", vars: { score: below.sc.label, min: below.mm.label } };
      } else {
        judged = { status: "unknown", reasonKey: "reason_eng_recommended_below", nextKey: "eng_next_rec_req",
          vars: { score: below.sc.label, min: below.mm.label } };
      }
    } else if (unknownTest && req.kind === "rec_opt") {
      judged = { status: "ok", incomplete: false, reasonKey: "reason_eng_not_required" };
    } else if (unknownTest) {
      const notAcc = (req.notAccepted || []).includes(unknownTest.test);
      judged = { status: "unknown", nextKey: "eng_next_check_official",
        reasonKey: notAcc ? "reason_eng_test_not_accepted" : "reason_eng_score_unknown_min",
        vars: { test: ENG_TEST_LABEL[unknownTest.test], score: unknownTest.label } };
    }
  } else if (parsed.entered && parsed.unparsed && req.kind === "rec_opt") {
    judged = { status: "ok", incomplete: false, reasonKey: "reason_eng_not_required" };
  } else if (parsed.entered && parsed.unparsed) {
    judged = { status: "unknown", reasonKey: "reason_eng_unparsed", nextKey: "eng_next_enter" };
  } else if (req.kind === "rec_opt") {
    judged = { status: "ok", incomplete: false, reasonKey: "reason_eng_not_required" };
  } else if (compTwo) {
    /* Composition done, no score: only a verified waiver clears this.
       Everywhere else it is an official-check unknown, not a pass. */
    judged = { status: "unknown", reasonKey: "reason_eng_comp_waiver_unknown", nextKey: "eng_next_check_official" };
  } else {
    judged = { status: "unknown", reasonKey: "reason_eng_no_score", nextKey: "eng_next_take" };
  }
  const out = { ...base, ...judged, incomplete: judged.incomplete !== undefined ? judged.incomplete : judged.status === "unknown" };
  if (applicability === "unknown" && !(req && (req.kind === "not_req" || req.kind === "rec_opt"))) {
    /* Applicability itself is undecided: even a passing score cannot
       make the English part final, and a failing one is not yet a
       confirmed fail. Keep the score judgment visible as detail. */
    out.detailReasonKey = out.reasonKey; out.detailVars = out.vars;
    out.status = "unknown"; out.incomplete = true;
    out.reasonKey = "reason_eng_residency_unknown"; out.vars = {};
    out.nextKey = "eng_next_residency";
  }
  return out;
}

function evaluate(program, opts) {
  opts = opts || {};
  const contract = opts.contract !== undefined ? opts.contract : contractFor(program.school.id);
  const verified = opts.verified !== undefined ? opts.verified : program.verified;
  const w = contract ? weightsFor(contract) : null;
  const gpa = opts.gpa !== undefined ? opts.gpa : gpaNumeric();
  const statusOf = opts.statusOf || courseStatusOf;
  const doneRaws = opts.doneRaws || null; /* what-if: completion assumed, lab included */
  const adj = (raw) => doneRaws && doneRaws.has(raw) ? "done" : labAdjustedStatus(raw, statusOf(raw));
  /* Conditional requirements (e.g. UIUC courses required only when
     applying with 50+ credit hours) bind only at/above the threshold:
     below it they are not missing; unknown credits keep them unknown. */
  const creditHours = parseFloat(state.credits);
  const req = program.requiredCourses
    .filter((raw) => { const m = String(raw).match(/required only if applying with (\d+)\+/i);
      return !m || isNaN(creditHours) || creditHours >= parseInt(m[1], 10); })
    .map((raw) => { let status = adj(raw);
      if (/required only if applying with \d+\+/i.test(raw) && isNaN(creditHours) && status === "missing") status = "unknown";
      return { raw, status, lectureStatus: statusOf(raw) }; });
  const upperSuggested = suggestedUpperCourses(program);
  const upperSource = program.recommendedCourses.length ? "official" : upperSuggested.length ? "suggested" : "none";
  const rec = (program.recommendedCourses.length ? program.recommendedCourses : upperSuggested)
    .map((raw) => ({ raw, status: adj(raw) }));
  const reqDone = req.filter((r) => r.status === "done");
  const reqPlanned = req.filter((r) => r.status === "planned");
  const reqMissing = req.filter((r) => r.status === "missing");
  const reqUnknown = req.filter((r) => !r.status || r.status === "unknown");
  const recDone = rec.filter((r) => r.status === "done" || r.status === "planned");
  const reasons = [], gates = [];
  let unknowns = reqUnknown.length;
  const labUnknownCount = req.filter((r) => r.lectureStatus === "done" && r.status === "unknown").length;
  unknowns = Math.max(0, unknowns - labUnknownCount) + (labUnknownCount > 0 ? 1 : 0);
  /* --- GPA gate (residency-aware) --- */
  let gateGpa = null, gateStatus = "unknown";
  if (contract && contract.residency_policy) {
    const rp = contract.residency_policy;
    if (rp.gate_gpa_resident !== undefined) {
      gateGpa = state.residency === "in" ? rp.gate_gpa_resident : (state.residency === "out" || state.residency === "intl") ? rp.gate_gpa_nonresident : null; /* unknown residency: neutral, no penalty */
    } else if (rp.gate_gpa_eng_comp !== undefined) {
      gateGpa = /engineer|computer/i.test(program.major.name) ? rp.gate_gpa_eng_comp : rp.gate_gpa;
    } else if (rp.gate_gpa !== undefined) gateGpa = rp.gate_gpa;
  }
  if (gateGpa !== null && gpa !== null) gateStatus = gpa >= gateGpa ? "ok" : "fail";
  else if (gateGpa !== null) { gateStatus = "unknown"; unknowns++; }
  else gateStatus = "unknown";
  gates.push({ key: "gate_gpa", status: gateStatus, detail: gateGpa !== null ? String(gateGpa) : "" });
  if (gateStatus === "fail") reasons.push({ key: "reason_gpa_gate_fail", vars: { min: gateGpa } });
  /* --- required gate --- */
  const expectation = program.requiredExpectation || null;
  let reqGate = "ok";
  if (expectation) {
    /* Official expectation is most/all (third-year) or at least half
       (second-year), not every item: meeting half is not a gate failure,
       and entry year is unknown here, so below half stays unknown. */
    reqGate = (reqDone.length + reqPlanned.length) * 2 >= req.length && req.length ? "ok" : "unknown";
  }
  else if (reqMissing.length) reqGate = "fail";
  else if (reqUnknown.length) reqGate = "unknown";
  else if (reqPlanned.length) reqGate = "planned";
  gates.push({ key: "gate_required", status: reqGate, detail: reqDone.length + "/" + req.length });
  {
    let minCredits = contract && contract.weight_profile === "uc" ? 60 : null;
    for (const c of [...(program.conditions || []), ...(program.requiredCourses || [])]) {
      const mm = String(c).match(/minimum (\d+) (?:semester|quarter|transferable|graded)/i) || String(c).match(/(\d+) graded credits/i) || (() => { const p = String(c).match(/\b(\d+) credits\b/i); return p && parseInt(p[1], 10) >= 24 ? p : null; })();
      if (mm) {
        let v = parseInt(mm[1], 10);
        /* Input is semester credits; quarter-credit minimums (UW graded
           credits) convert at 2/3 so the comparison uses one unit. */
        if (/quarter|graded credits/i.test(String(c)) || program.school.id.startsWith("university-of-washington")) v = Math.round(v * 2 / 3);
        minCredits = Math.max(minCredits || 0, v);
      }
    }
    if (minCredits) {
      const credits = parseFloat(state.credits);
      gates.push({ key: "gate_credits", status: isNaN(credits) ? "unknown" : credits >= minCredits ? "ok" : "fail", detail: isNaN(credits) ? "≥" + minCredits : credits + "/" + minCredits });
      if (isNaN(credits)) unknowns++;
      else if (credits < minCredits) reasons.push({ key: "reason_credits_below", vars: { credits, min: minCredits } });
    }
  }
  /* Unconfirmed gates (english / SAT): an entered score is not checked
     against the school minimum here, so it must never clear the gate by
     itself. It counts as an unknown and caps the grade at B, which with
     the unknowns range keeps it strictly below a confirmed pass. */
  let unconfirmedGate = false;
  if (contract && contract.sat_required) {
    gates.push({ key: "gate_sat", status: "unknown", detail: "" });
    unknowns++;
    unconfirmedGate = true;
    if (state.satScore) reasons.push({ key: "reason_sat_score_entered", vars: {} });
  }
  /* --- english gate --- */
  const english = englishGateFor(program.school.id);
  let engGate = english.status;
  if (english.applicability !== "domestic") {
    gates.push({ key: "gate_english", status: engGate === "na" ? "ok" : engGate, detail: "" });
    if (engGate === "unknown") { unknowns++; unconfirmedGate = true; }
    if (english.reasonKey) reasons.unshift({ key: english.reasonKey, vars: english.vars || {} });
  }
  /* --- schedule --- */
  const left = termsLeft();
  let schedule = "unknown";
  if (expectation) schedule = "possible"; /* area expectations can also be finished after transfer */
  else if (reqMissing.length === 0 && reqUnknown.length === 0) schedule = "possible";
  else if (left !== null) {
    /* Required courses only — recommended courses never make a timeline
       impossible. Need = longest prerequisite chain among missing/unknown
       required courses, or capacity at 4 courses per term. */
    const pending = expectation ? [] : [...reqMissing, ...reqUnknown];
    let chainNeed = 1;
    for (const chain of PREREQ_CHAINS) {
      const idxs = pending.map((r) => {
        const ids = canonicalIds(r.raw).filter((id) => chain.includes(id));
        return ids.length ? Math.max(...ids.map((id) => chain.indexOf(id))) : -1;
      }).filter((i) => i >= 0);
      if (idxs.length) chainNeed = Math.max(chainNeed, Math.max(...idxs) - Math.min(...idxs) + 1, idxs.length);
    }
    const need = Math.max(chainNeed, Math.ceil(pending.length / 4));
    schedule = need <= left - 1 ? "possible" : need === left ? "tight" : "impossible";
  }

  /* --- element strengths --- */
  const admit = opts.admit !== undefined ? opts.admit : parseAdmitGpaRange(program.school.id);
  let gpaStrength = "unknown";
  if (gpa !== null && admit) {
    /* Range input that straddles the admitted floor is not judged by its
       midpoint — position stays unconfirmed until an exact GPA is given. */
    const rangeM = !opts.hypothetical && !state.gpaExact && state.gpa ? String(state.gpa).match(/^(\d\.\d)-(\d\.\d)$/) : null;
    if (rangeM && parseFloat(rangeM[1]) < admit.lo && parseFloat(rangeM[2]) >= admit.lo) {
      gpaStrength = "unknown";
      reasons.push({ key: "reason_gpa_range_straddle", vars: { range: admit.label } });
    } else {
      if (gpa < admit.lo - 0.15) gpaStrength = "critical";
      else if (gpa < admit.lo) gpaStrength = "weak";
      else if (gpa <= admit.hi) gpaStrength = "ok";
      else gpaStrength = "strong";
      reasons.push({ key: gpaStrength === "weak" || gpaStrength === "critical" ? "reason_gpa_below_range" : gpaStrength === "strong" ? "reason_gpa_above_range" : "reason_gpa_in_range", vars: { range: admit.label } });
    }
  } else if (gpa !== null && gateGpa !== null) {
    gpaStrength = gpa >= gateGpa + 0.4 ? "ok" : gpa >= gateGpa ? "weak" : "critical";
  } else if (gpa === null) unknowns++;
  if (!opts.hypothetical && !state.gpaExact && state.gpa && state.gpa !== "none") unknowns++; /* range input: grade is a range */
  let reqStrength = "ok";
  if (expectation) {
    const answered = reqDone.length + reqPlanned.length + reqMissing.length;
    if (!answered) reqStrength = "unknown";
    else if ((reqDone.length + reqPlanned.length) * 2 >= req.length) reqStrength = "ok";
    else reqStrength = "weak"; /* below the half expectation; never critical */
  }
  else if (reqMissing.length >= 3) reqStrength = "critical";
  else if (reqMissing.length >= 1) reqStrength = "weak";
  else if (reqUnknown.length) reqStrength = "unknown";
  if (reqMissing.length) reasons.push({ key: "reason_required_missing", vars: { n: reqMissing.length } });
  else if (reqPlanned.length) reasons.push({ key: "reason_required_planned", vars: {} });
  else if (req.length && !reqUnknown.length) reasons.push({ key: "reason_required_done", vars: {} });
  let upperStrength = "unknown";
  const recAnswered = rec.filter((r) => r.status && r.status !== "unknown").length;
  if (upperSource === "official" && rec.length && recAnswered < rec.length) unknowns++;
  if (rec.length && recAnswered) {
    /* Official list: judged on answered courses, unknowns widen the range.
       Suggested list: optional depth, so unanswered never widens the range
       and weakness is only called once most of the list is answered. */
    const ratio = upperSource === "suggested" ? recDone.length / rec.length : recDone.length / recAnswered;
    if (upperSource === "suggested" && (rec.length < 3 || recAnswered < Math.ceil(rec.length / 2)) && recDone.length < 2) {
      upperStrength = recDone.length ? "ok" : "unknown";
    } else {
      upperStrength = ratio >= 0.75 ? "strong" : ratio >= 0.5 ? "ok" : "weak";
    }
    if (upperStrength !== "unknown") {
      reasons.push({ key: upperSource === "suggested"
        ? (upperStrength === "weak" ? "reason_upper_suggested_gap" : "reason_upper_suggested_done")
        : (upperStrength === "weak" ? "reason_rec_gap" : "reason_rec_done"),
        vars: { done: recDone.length, total: rec.length } });
    }
  }
  if (req.some((r) => r.lectureStatus === "done" && r.status !== "done")) reasons.push({ key: "reason_lab_missing", vars: {} });
  const ccc = state.from === "cc" && state.originState === "ca";
  if (ccc && contract && contract.priority_rules && contract.priority_rules.ccc_priority) {
    reasons.push({ key: "reason_ccc", vars: {} });
  }
  const schoolState = SCHOOL_STATE[program.school.id];
  if ((state.from === "cc" || state.from === "4yr") && state.originState && schoolState &&
      state.originState === schoolState && state.residency !== "in" && !ccc) {
    reasons.push({ key: "reason_same_state", vars: {} });
  }
  /* --- P2 precision modules (observable facts only) --- */
  const mod = (opts.modules !== undefined ? opts.modules : state.modules) || {};
  let belowCount = 0, prereqGpa = null;
  if (mod.gradesDone) {
    const doneReq = reqDone.map((r) => r.raw);
    belowCount = (mod.belowB || []).filter((raw) => doneReq.includes(raw)).length;
    if (doneReq.length) prereqGpa = Math.round(((doneReq.length - belowCount) * 3 + belowCount * 2) / doneReq.length * 100) / 100;
    if (belowCount) reasons.push({ key: "reason_grades_below", vars: { n: belowCount } });
  }
  let ecStrength = "unknown", essayStrength = "unknown", recStrength = "unknown";
  let ecPts = null, essayPts = null;
  if (mod.ecDone) {
    /* Agency-style depth: kind, duration, role, major relevance, outcome.
       Each signal counts; depth, not the number of activities. */
    const cats = (mod.ecCats || []).filter((c) => c !== "none");
    let pts = 0;
    if (cats.length) pts++;
    if (mod.ecDuration === "term" || mod.ecDuration === "long") pts++;
    if (mod.ecDuration === "long") pts++;
    if (mod.ecRole === "leader" || mod.ecRole === "founder") pts++;
    const prefCats = EC_PREFERRED_CATS[majorCategoryOf(program.major.name)] || [];
    if (mod.ecRelated === "yes" ||
        (mod.ecRelated !== "no" && cats.some((c) => prefCats.includes(c)))) pts++;
    if (mod.ecOutcome === "award") pts++;
    else if (mod.ecOutcome === "participated" && mod.ecDuration === "long") pts++;
    if (!cats.length) pts = 0; /* "nothing notable" cannot become strong via other chips */
    ecPts = pts;
    ecStrength = pts >= 5 ? "strong" : pts >= 3 ? "ok" : "weak";
    if (w && w.ec > 0) reasons.push({ key: ecStrength === "weak" ? "reason_ec_weak" : ecStrength === "strong" ? "reason_ec_strong" : "reason_ec_ok", vars: {} });
  }
  if (mod.essayDone) {
    let pts = 0;
    if (mod.essayTopic === "yes") pts++;
    if (mod.essayWhy === "yes") pts++;
    if (mod.essayStatus === "draft" || mod.essayStatus === "revised") pts++;
    if (mod.essayFeedback === "yes") pts++;
    const essayMax = w && w.structure === "holistic" ? 4 : 3; /* why-question only asked at holistic schools */
    essayPts = pts;
    essayStrength = pts >= essayMax ? "strong" : pts >= essayMax - 1 ? "ok" : "weak";
    if (w && w.essay > 0) reasons.push({ key: essayStrength === "weak" ? "reason_essay_weak" : essayStrength === "strong" ? "reason_essay_strong" : "reason_essay_ok", vars: {} });
    if (w && w.rec > 0) {
      /* Unanswered is unknown, never punished as weak. */
      recStrength = mod.recStatus === "yes" ? "ok" : mod.recStatus ? "weak" : "unknown";
      if (recStrength === "weak") reasons.push({ key: "reason_rec_weak", vars: {} });
      if (recStrength === "unknown" && w.rec > 5) unknowns++;
    }
  }
  if (state.cBelow === "yes") reasons.push({ key: "reason_cbelow", vars: {} });
  /* Grade trend: fact input, shown as a reason only. No official weight
     exists for it, so it never caps or lifts the grade by itself. */
  if (state.recentGpa !== null && state.recentGpa !== undefined && state.recentGpa !== "" &&
      state.gpaExact !== null && state.gpaExact !== undefined && state.gpaExact !== "") {
    const trend = parseFloat(state.recentGpa) - parseFloat(state.gpaExact);
    if (!isNaN(trend) && trend >= 0.1) reasons.splice(Math.min(2, reasons.length), 0, { key: "reason_trend_up", vars: {} });
    else if (!isNaN(trend) && trend <= -0.1) reasons.splice(Math.min(2, reasons.length), 0, { key: "reason_trend_down", vars: {} });
  }
  const trapBad = Object.values(state.traps || {}).includes("no");
  const trapUnknown = Object.values(state.traps || {}).includes("unknown");
  if (trapBad || trapUnknown) reasons.push({ key: "reason_trap", vars: {} });
  if (unknowns > 0) reasons.push({ key: "reason_unknown", vars: { n: unknowns } });
  /* --- grade by cap rules --- */
  let grade = null, gradeRange = null, upKey = "up_none";
  const canGrade = verified && contract && program.hasData;
  if (canGrade) {
    grade = "A";
    const weakCaps = [];
    const applyWeak = (strength, weight, isCore) => {
      if (strength === "critical") weakCaps.push({ cap: weight >= 20 ? "D" : "C", core: isCore });
      else if (strength === "weak") weakCaps.push({ cap: weight >= 20 ? "C" : "B", core: isCore });
    };
    applyWeak(gpaStrength, w.gpa, true);
    applyWeak(reqStrength, w.required, true);
    if (upperSource === "official") applyWeak(upperStrength, w.upper, false);
    /* Suggested competitiveness courses inform position/reasons only —
       an unverified general list must never cap the grade like an
       official requirement. */
    /* Essay/EC: measured modules cap by weight; unmeasured holistic =>
       unknown range; comprehensive => A blocked only; screening => ignored. */
    if (mod.gradesDone && belowCount >= 2 && reqDone.length && belowCount / reqDone.length >= 0.25) weakCaps.push({ cap: "B", core: true });
    /* Screening-level weights (<=5) never cap the grade: those schools
       barely use essay/EC, so preparation there must not drag a strong
       academic profile down. */
    if (mod.ecDone && w.ec > 5) applyWeak(ecStrength, w.ec, false);
    if (mod.essayDone && w.essay > 5) {
      if (w.essay >= 15 && mod.essayTopic !== "yes" && mod.essayStatus === "none") weakCaps.push({ cap: "D", core: false }); /* unanswered topic does not dodge the cap */
      else applyWeak(essayStrength, w.essay, false);
    }
    if (mod.essayDone && w.rec > 5 && recStrength !== "unknown") applyWeak(recStrength, w.rec, false);
    let essayEcUnknown = false;
    const modulesMeasured = mod.ecDone && mod.essayDone;
    if (!modulesMeasured) {
      if (w.structure === "holistic" && (w.essay + w.ec) >= 20) essayEcUnknown = true;
      else if (w.structure === "comprehensive" && (w.essay + w.ec) >= 15) essayEcUnknown = true;
    }
    /* Plus factors: two or more strong non-core elements (upper courses,
       EC depth, essay) partly offset one non-core weakness, the way a
       holistic reader weighs a profile. Core GPA/required caps never move. */
    const strongPlus = [ecStrength, essayStrength].filter((x) => x === "strong").length; /* suggested/official upper never lifts grade */
    let capsToApply = weakCaps;
    if (strongPlus >= 2) {
      const idx = weakCaps.findIndex((c) => !c.core && c.cap === "B");
      if (idx >= 0) {
        capsToApply = weakCaps.filter((_, i) => i !== idx);
        reasons.unshift({ key: "reason_plus_offset", vars: {} });
      }
    }
    for (const c of capsToApply) grade = capGrade(grade, c.cap);
    if (capsToApply.filter((c) => c.cap === "B").length >= 2) grade = capGrade(grade, "C");
    if (contract.competitive_gpa_eng && (program.conditions || []).some((c) => /Competitive applicants have GPA/i.test(c)) && gpa !== null && gpa < contract.competitive_gpa_eng) {
      grade = capGrade(grade, "C"); /* official competitive guideline, not a hard gate */
      reasons.unshift({ key: "reason_gpa_competitive", vars: { min: contract.competitive_gpa_eng } });
    }
    if (reqPlanned.length) grade = capGrade(grade, "B"); /* planned is not completed */
    { const cg = gates.find((g) => g.key === "gate_credits");
      if (cg && cg.status === "fail") grade = capGrade(grade, "C"); /* credits incl. planned below minimum */ }
    if (state.cBelow === "yes") grade = capGrade(grade, "B");
    if (unconfirmedGate) grade = capGrade(grade, "B"); /* english/SAT not confirmed against school minimum */
    if (trapBad) grade = capGrade(grade, "C");
    if (!admit) grade = capGrade(grade, "B"); /* no published range: no A */
    if (gpa === null || reqUnknown.length) grade = capGrade(grade, "B");
    /* gates */
    /* E only when the gate cannot be met this cycle. A currently-unmet
       gate that can still be fixed caps the grade instead. */
    const majorClosed = (program.conditions || []).some((c) => /closed to (external )?transfer/i.test(c));
    if (majorClosed) { grade = "E"; gradeRange = null; reasons.unshift({ key: "reason_major_closed", vars: {} }); }
    else if (schedule === "impossible" && (reqMissing.length || gateStatus === "fail" || engGate === "fail")) grade = "E";
    else {
      if (gateStatus === "fail") grade = capGrade(grade, "D");
      if (engGate === "fail") grade = capGrade(grade, "C"); /* below the verified English minimum */
      if (reqMissing.length && schedule === "tight") grade = capGrade(grade, "C");
    }
    /* CCC priority is shown as a reason only. It never overrides a cap:
       the grade doc's worked example keeps UCLA at C despite CCC priority. */
    /* Range GPA: the band must cover the whole input range. If the low
       end would cap two or more letters below the midpoint grade, the
       grade is held until an exact GPA is given. */
    if (!opts.hypothetical && admit && !state.gpaExact && state.gpa) {
      const rm = String(state.gpa).match(/^(\d\.\d)-(\d\.\d)$/);
      if (rm) {
        const lo = parseFloat(rm[1]);
        const loStrength = lo < admit.lo - 0.15 ? "critical" : lo < admit.lo ? "weak" : lo <= admit.hi ? "ok" : "strong";
        const worstCap = loStrength === "critical" ? (w.gpa >= 20 ? "D" : "C")
          : loStrength === "weak" ? (w.gpa >= 20 ? "C" : "B") : null;
        if (worstCap && GRADE_ORDER.indexOf(worstCap) > GRADE_ORDER.indexOf(grade)) {
          const diff = GRADE_ORDER.indexOf(worstCap) - GRADE_ORDER.indexOf(grade);
          if (diff >= 2) { gradeRange = [grade, worstCap]; grade = null; }
          else gradeRange = [grade, worstCap];
        }
      }
    }
    /* range for user-unknowns */
    if (grade && grade !== "E" && (unknowns > 0 || essayEcUnknown)) {
      const down = GRADE_ORDER[Math.min(3, GRADE_ORDER.indexOf(grade) + (essayEcUnknown && w.structure === "holistic" ? 2 : unknowns >= 3 ? 2 : 1))];
      if (down !== grade) gradeRange = [grade, down];
      if (gradeRange && GRADE_ORDER.indexOf(down) - GRADE_ORDER.indexOf(grade) >= 2 && unknowns >= 3) grade = null; /* too wide: hold */
    }
    if (engGate === "fail" || english.incomplete) upKey = "up_english";
    else if (gpaStrength === "weak" || gpaStrength === "critical") upKey = "up_gpa";
    else if (reqMissing.length) upKey = "up_required";
    else if (labUnknownCount > 0) upKey = "up_lab";
    else if (upperStrength === "weak") upKey = "up_rec";
    else if (essayStrength === "weak" || ecStrength === "weak") upKey = "up_unknown";
    else if (unknowns > 0) upKey = "up_unknown";
  }
  /* Position within the letter: weighted element points, known elements
     only. This is what moves when EC/upper/GPA improve inside one letter;
     it is a readiness position, never a probability or a total score. */
  const strengthPts = { critical: 0.05, weak: 0.3, ok: 0.65, strong: 0.95 };
  let gpaPts = null;
  if (gpa !== null && admit) {
    const lo = admit.lo - 0.3, hi = admit.hi + 0.1;
    gpaPts = Math.max(0, Math.min(1, (gpa - lo) / (hi - lo)));
  } else if (gpaStrength !== "unknown") gpaPts = strengthPts[gpaStrength];
  else if (gpa !== null) gpaPts = Math.max(0, Math.min(1, (gpa - 2.5) / 1.5)); /* position only; no admitted-range claim */
  const elementPoints = {
    gpa: gpaPts,
    required: req.length && (reqDone.length + reqPlanned.length + reqMissing.length) >= Math.ceil(req.length / 2)
      ? Math.max(0, Math.min(1, (reqDone.length + reqPlanned.length * 0.6) / req.length)) : null,
    upper: rec.length && recAnswered >= Math.ceil(rec.length / 2) ? recDone.length / rec.length : null,
    ec: ecPts !== null ? ecPts / 6 : null,
    essay: essayPts !== null ? Math.min(1, essayPts / (w && w.structure === "holistic" ? 4 : 3)) : null
  };
  let position = null, positionScore = null;
  if (w) {
    let sum = 0, wsum = 0;
    for (const k of ["gpa", "required", "upper", "ec", "essay"]) {
      if (elementPoints[k] === null || !w[k]) continue;
      sum += elementPoints[k] * w[k]; wsum += w[k];
    }
    const totalW = ["gpa", "required", "upper", "ec", "essay"].reduce((a, k) => a + (w[k] || 0), 0);
    if (wsum && wsum >= totalW * 0.5 && unknowns < 3) {
      const score = sum / wsum;
      positionScore = score;
      position = score >= 0.75 ? "top" : score >= 0.58 ? "upper" : score >= 0.42 ? "mid" : score >= 0.25 ? "lower" : "bottom";
    }
  }
  return { grade, gradeRange, canGrade, gates, reasons: reasons.slice(0, 5), upKey, position, positionScore, elementPoints,
    upperSource, upperSuggested, ecPts, essayPts,
    schedule, unknowns, admit, weights: w, contract,
    counts: { reqTotal: req.length, reqDone: reqDone.length, reqPlanned: reqPlanned.length,
      reqMissing: reqMissing.length, reqUnknown: reqUnknown.length,
      recTotal: rec.length, recDone: recDone.length },
    missingRaws: reqMissing.map((r) => r.raw), unknownRaws: reqUnknown.map((r) => r.raw),
    recMissingRaws: rec.filter((r) => r.status === "missing").map((r) => r.raw),
    recUnknownCount: rec.filter((r) => !r.status || r.status === "unknown").length,
    recUnknownRaws: rec.filter((r) => !r.status || r.status === "unknown").map((r) => r.raw),
    strengths: { gpa: gpaStrength, required: reqStrength, upper: upperStrength, ec: ecStrength, essay: essayStrength },
    gpaValue: gpa, gateGpa,
    prereqGpa, belowCount, ecStrength, essayStrength, recStrength, english };
}

/* ---------- P1 screens ---------- */
function optBtn(action, value, label, selected) {
  return `<button class="opt ${selected ? "selected" : ""}" role="radio" aria-checked="${!!selected}" data-action="${action}" data-value="${esc(value)}">${esc(label)}<span class="check" aria-hidden="true">✓</span></button>`;
}
function screenQ1() {
  return `<div class="wrap flow">
    ${flowHead(1, 6, "chapter_target", esc(t("q2_title")), esc(t("q2_sub")), "home")}
    <div class="search-box">
      <label class="sr-only" for="schoolSearch">${esc(t("school_search_ph"))}</label>
      <input id="schoolSearch" type="search" placeholder="${esc(t("school_search_ph"))}" autocomplete="off">
    </div>
    <div class="list-scroll" id="schoolList" role="radiogroup" aria-label="${esc(t("q2_title"))}">
      ${sortedSchools().map(schoolOptionHtml).join("")}
    </div>
    <div class="empty-state" id="schoolEmpty" hidden>${esc(t("school_no_result"))}</div>
    <p class="sec-sub rank-note">${esc(t("rank_source_note"))}</p>
    ${flowFoot("q2", t("next"))}
  </div>`;
}

/* Major list with verified-first sections and honest counts.
   Only this school's majors are ever shown. */
function majorSectionsHtml(school, renderItem, verifiedOnly) {
  const all = sortedMajors(school);
  const verified = all.filter((m) => isVerifiedMajor(m.id));
  const unverified = all.filter((m) => !isVerifiedMajor(m.id));
  const pct = all.length ? Math.round((verified.length / all.length) * 100) : 0;
  const mailto = "mailto:kimhamin060307@gmail.com?subject=" +
    encodeURIComponent("[TransferCheck] Verification request: " + school.name) +
    "&body=" + encodeURIComponent("School: " + school.name);
  return `<p class="sec-sub major-count">${esc(t("major_count_line",
      { total: all.length, verified: verified.length, pct }))}</p>
    <div class="major-section">
      <h3 class="major-sec-title">${esc(t("major_sec_verified"))} (${verified.length})</h3>
      ${verified.length ? verified.map(renderItem).join("")
        : `<p class="sec-sub">${esc(t("major_none_verified"))}</p>`}
    </div>
    ${verifiedOnly || !unverified.length ? "" : `<div class="major-section">
      <h3 class="major-sec-title">${esc(t("major_sec_unverified"))} (${unverified.length})</h3>
      <p class="sec-sub">${esc(t("major_unverified_guide"))}</p>
      <div class="plan-btns">
        <a class="btn-ghost" href="/schools/${esc(school.id)}">${esc(t("detail_official_page"))}</a>
        <a class="btn-ghost" href="${mailto}">${esc(t("major_request_verify"))}</a>
      </div>
      ${unverified.map(renderItem).join("")}
    </div>`}`;
}

function screenQ2() {
  const school = schoolById(state.schoolId);
  if (!school) return null;
  const terms = [["2027-fall", "term_2027_fall"], ["2028-spring", "term_2028_spring"], ["2028-fall", "term_2028_fall"], ["later", "term_later"]];
  return `<div class="wrap flow">
    ${flowHead(2, 6, "chapter_target", esc(t("q3_title")), esc(t("q3_sub", { school: school.name })), "q1")}
    <div class="search-box">
      <label class="sr-only" for="majorSearch">${esc(t("major_search_ph"))}</label>
      <input id="majorSearch" type="search" placeholder="${esc(t("major_search_ph"))}" autocomplete="off">
    </div>
    <div class="list-scroll" id="majorList" role="radiogroup" aria-label="${esc(t("q3_title"))}">
      ${majorSectionsHtml(school, (m) => majorOptionHtml(school, m), false)}
    </div>
    <div class="empty-state" id="majorEmpty" hidden>${esc(t("major_no_result"))}</div>
    ${preflightHtml(school)}
    <h2 class="sub-q">${esc(t("p1_term_q"))}</h2>
    <div class="options" role="radiogroup" aria-label="${esc(t("p1_term_q"))}">
      ${terms.map(([v, k]) => optBtn("select-term", v, t(k), state.targetTerm === v)).join("")}
    </div>
    ${flowFoot("q3", t("next"))}
  </div>`;
}
function screenQ3() {
  const fromOpts = [["cc", "from_cc"], ["4yr", "from_4yr"], ["kr", "from_kr"], ["other", "from_other"]];
  const stateOpts = US_STATES;
  const resOpts = [["in", "res_in"], ["out", "res_out"], ["intl", "res_intl"], ["unknown", "res_unknown"]];
  return `<div class="wrap flow">
    ${flowHead(3, 6, "chapter_situation", esc(t("p1_origin_title")), esc(t("p1_origin_sub")), "q2")}
    <div class="options" role="radiogroup" aria-label="${esc(t("q1_title"))}">
      ${fromOpts.map(([v, k]) => optBtn("select-from", v, t(k), state.from === v)).join("")}
    </div>
    ${state.from === "kr" ? "" : `<label class="form-label" for="originStateSel">${esc(t("p1_origin_state"))}</label>`}
    ${state.from === "kr" ? "" : `<select id="originStateSel" class="state-select" aria-label="${esc(t("p1_origin_state"))}">
      <option value="" ${!state.originState ? "selected" : ""}>${esc(t("state_select_ph"))}</option>
      ${stateOpts.map(([v, name]) => `<option value="${v}" ${state.originState === v ? "selected" : ""}>${esc(name)} (${v.toUpperCase()})</option>`).join("")}
      <option value="outside" ${state.originState === "outside" ? "selected" : ""}>${esc(t("state_outside"))}</option>
    </select>`}
    <h2 class="sub-q">${esc(t("p1_residency_q"))}</h2>
    <div class="options" role="radiogroup" aria-label="${esc(t("p1_residency_q"))}">
      ${resOpts.map(([v, k]) => optBtn("select-residency", v, t(k), state.residency === v)).join("")}
    </div>
    ${flowFoot("q4", t("next"))}
  </div>`;
}
function screenQ4() {
  return `<div class="wrap flow">
    ${flowHead(4, 6, "chapter_situation", esc(t("q4_title")), "", "q3")}
    <details class="why"><summary>${esc(t("gpa_why_q"))}</summary><p>${esc(t("gpa_why"))}</p></details>
    <label class="form-label" for="gpaExact">${esc(t("p1_gpa_exact_q"))}</label>
    <input id="gpaExact" type="number" inputmode="decimal" step="0.01" min="0" max="4" value="${esc(state.gpaExact || "")}" placeholder="${esc(t("p1_gpa_exact_ph"))}">
    <h2 class="sub-q">${esc(t("p1_gpa_or_range"))}</h2>
    <div class="options" role="radiogroup" aria-label="${esc(t("q4_title"))}">
      ${GPA_OPTIONS.map((v) => optBtn("select-gpa", v, gpaLabel(v), state.gpa === v)).join("")}
    </div>
    <label class="form-label" for="credits">${esc(t("p1_credits_q"))}</label>
    <input id="credits" type="number" inputmode="numeric" min="0" max="200" value="${esc(state.credits || "")}" placeholder="${esc(t("p1_credits_ph"))}">
    ${flowFoot("q5", t("next"))}
  </div>`;
}
function statusChipsHtml(raw) {
  const cur = courseStatusOf(raw);
  return `<div class="status-chips" role="radiogroup" aria-label="${esc(raw)}">
    ${[["done", "st_done"], ["planned", "st_planned"], ["missing", "st_missing"], ["unknown", "st_unknown"]].map(([v, k]) =>
      `<button class="status-chip ${cur === v ? "selected" : ""}" role="radio" aria-checked="${cur === v}" data-action="course-status" data-value="${esc(v)}" data-raw="${encodeURIComponent(raw)}">${esc(t(k))}</button>`).join("")}
  </div>`;
}
function ladderGroups(program) {
  const groups = [], used = new Set();
  for (const chain of PREREQ_CHAINS) {
    const raws = program.requiredCourses.filter((raw) => {
      const ids = canonicalIds(raw);
      return ids.some((id) => chain.includes(id));
    });
    const levels = raws.map((raw) => ({ raw, idx: Math.max(...canonicalIds(raw).filter((id) => chain.includes(id)).map((id) => chain.indexOf(id))) }))
      .sort((a, b) => a.idx - b.idx);
    const uniq = levels.filter((l, i) => i === 0 || l.idx !== levels[i - 1].idx);
    if (uniq.length >= 2) {
      groups.push({ chain, levels: uniq });
      uniq.forEach((l) => used.add(l.raw));
    }
  }
  return { groups, used };
}
function trapQuestions(program) {
  const text = program.requiredCourses.join(" ").toLowerCase();
  const qs = [];
  if (/physics/.test(text)) qs.push(["physics", "trap_physics"]);
  if (/chemistry/.test(text)) qs.push(["chem", "trap_chem"]);
  if (/programming|computer science|c\+\+/.test(text)) qs.push(["cs", "trap_cs"]);
  if (/statistics/.test(text)) qs.push(["stats", "trap_stats"]);
  return qs;
}
function labChipsHtml(raw) {
  if (/no lab required|lab not required/i.test(raw)) return "";
  if (!labSubject(raw) && !needsLabExplicit(raw)) return "";
  const cur = (state.labStatus || {})[raw];
  return `<div class="lab-row"><span class="lab-q">${esc(t("lab_q"))}</span>
    <div class="status-chips" role="radiogroup" aria-label="${esc(raw)} lab">
      ${[["yes", "lab_yes"], ["no", "lab_no"], ["unknown", "lab_unknown"]].map(([v, k]) =>
        `<button class="status-chip ${cur === v ? "selected" : ""}" role="radio" aria-checked="${cur === v}" data-action="lab-status" data-value="${v}" data-raw="${encodeURIComponent(raw)}">${esc(t(k))}</button>`).join("")}
    </div></div>`;
}
function courseRowP1(raw, kind) {
  const subs = expandRangeRaw(raw);
  if (subs) {
    return `<div class="course p1-course range-course">
      <div class="course-top"><span class="c-name">${esc(raw)}</span><span class="chip-kind">${esc(t(kind === "required" ? "chip_required" : kind === "suggested" ? "chip_suggested" : "chip_recommended"))}</span></div>
      <div class="ladder-q">${esc(t("p1_ladder_each"))}</div>
      ${subs.map((sub) => `<div class="sub-course"><div class="course-top"><span class="c-name">${esc(sub)}</span></div>
        ${statusChipsHtml(sub)}${labChipsHtml(sub)}</div>`).join("")}
    </div>`;
  }
  return `<div class="course p1-course">
    <div class="course-top"><span class="c-name">${esc(raw)}</span><span class="chip-kind">${esc(t(kind === "required" ? "chip_required" : kind === "suggested" ? "chip_suggested" : "chip_recommended"))}</span></div>
    ${statusChipsHtml(raw)}${labChipsHtml(raw)}
  </div>`;
}
function pendingAddHtml() {
  if (!pendingAdd) return "";
  return `<div class="match-panel" role="group" aria-label="${esc(t("add_match_title"))}">
    <p class="sec-sub"><b>${esc(pendingAdd.input)}</b> — ${esc(t(pendingAdd.candidates.length ? "add_match_title" : "add_match_none"))}</p>
    <div class="action-stack">
      ${pendingAdd.candidates.map((c) => `<button class="action-card" data-action="add-match-confirm" data-raw="${encodeURIComponent(c.raw)}">
        <span class="action-text"><b>${esc(c.raw)}</b></span><span class="action-arrow" aria-hidden="true">›</span></button>`).join("")}
      <button class="btn-ghost" data-action="add-match-keep">${esc(t("add_match_keep"))}</button>
      <button class="btn-ghost" data-action="add-match-cancel">${esc(t("add_match_cancel"))}</button>
    </div></div>`;
}
function customCoursesHtml() {
  const list = state.customCourses || [];
  if (!list.length) return "";
  return `<div class="section"><h2>${esc(t("custom_added_title"))}</h2>
    <div class="course-list">${list.map((c) => `<div class="course"><div class="course-top">
      <span class="c-name">${esc(c.input)}${c.matched ? " → " + esc(c.matched) : ""}</span>
      <span class="c-state ${c.matched && courseStatusOf(c.matched) === "done" ? "ok" : "rec"}">${esc(!c.matched ? t("custom_unmatched_tag") : courseStatusOf(c.matched) === "done" ? t("st_done") : courseStatusOf(c.matched) === "missing" ? t("st_missing") : t("custom_unmatched_tag"))}</span>
    </div></div>`).join("")}</div></div>`;
}
function screenQ5() {
  const program = currentProgram();
  if (!program) return null;
  const head = flowHead(5, 6, "chapter_courses", esc(t("q5_title")),
    esc(t("q5_sub", { school: program.school.name, major: program.major.name })), "q4");
  if (!program.hasCourseData) {
    return `<div class="wrap flow">${head}
      <div class="empty-state"><p><b>${esc(t("q5_no_data_title"))}</b></p>
      <p style="margin-top:8px">${esc(t("q5_no_data_body"))}</p>
      <p style="margin-top:12px">${badgeHtml(program.verified)}</p></div>
      ${flowFoot(needsQ6(program) ? "q6" : "review", needsQ6(program) ? t("next") : t("to_review"))}</div>`;
  }
  const seg = state.courseSeg || "direct";
  const segHtml = `<div class="segment-tabs" role="tablist">
    <button class="segment-tab ${seg === "direct" ? "active" : ""}" role="tab" aria-selected="${seg === "direct"}" data-action="course-seg" data-value="direct">${esc(t("p1_seg_direct"))}</button>
    <button class="segment-tab ${seg === "transcript" ? "active" : ""}" role="tab" aria-selected="${seg === "transcript"}" data-action="course-seg" data-value="transcript">${esc(t("p1_seg_transcript"))}</button>
  </div>`;
  if (seg === "transcript") {
    return `<div class="wrap flow">${head}${segHtml}
      ${transcriptHtml()}
      ${flowFoot(needsQ6(program) ? "q6" : "review", t("next"))}</div>`;
  }
  const doneFold = [], restReq = [];
  for (const raw of program.requiredCourses) {
    if (courseStatusOf(raw) === "done" && state.targets.length > 0) doneFold.push(raw);
    else restReq.push(raw);
  }
  const ladderHtml = "";
  const traps = trapQuestions(program);
  const trapHtml = traps.length ? `<div class="section"><h2>${esc(t("p1_trap_title"))}</h2>
    ${traps.map(([key, labelKey]) => `<div class="course p1-course">
      <div class="course-top"><span class="c-name">${esc(t(labelKey))}</span></div>
      <div class="status-chips" role="radiogroup" aria-label="${esc(t(labelKey))}">
        ${[["yes", "ans_yes"], ["no", "ans_no"], ["unknown", "ans_unknown"]].map(([v, k]) =>
          `<button class="status-chip ${(state.traps || {})[key] === v ? "selected" : ""}" data-action="trap" data-value="${key}|${v}">${esc(t(k))}</button>`).join("")}
      </div></div>`).join("")}
    <div class="course p1-course">
      <div class="course-top"><span class="c-name">${esc(t("p1_cbelow_q"))}</span></div>
      <div class="status-chips" role="radiogroup" aria-label="${esc(t("p1_cbelow_q"))}">
        ${[["yes", "ans_yes"], ["no", "ans_no"], ["unknown", "ans_unknown"]].map(([v, k]) =>
          `<button class="status-chip ${state.cBelow === v ? "selected" : ""}" data-action="cbelow" data-value="${v}">${esc(t(k))}</button>`).join("")}
      </div>
    </div></div>` : "";
  const nextRoute = needsQ6(program) ? "q6" : "review";
  return `<div class="wrap flow">${head}${segHtml}
    ${state.moduleFeedback ? `<p class="module-feedback" role="status">${esc(state.moduleFeedback)}</p>` : ""}
    <p class="q-sub">${esc(t("p1_course_sub"))}</p>
    ${doneFold.length ? `<p class="diff-note">${esc(t("diff_only_note"))}</p>
      <details class="why"><summary>${esc(t("done_folded", { n: doneFold.length }))}</summary>
      ${doneFold.map((raw) => courseRowP1(raw, "required")).join("")}</details>` : ""}
    <div class="course-list">${ladderHtml}${restReq.map((raw) => courseRowP1(raw, "required")).join("")}</div>
    <div class="live-count" id="liveCount" role="status">${liveCountHtml(program)}</div>
    <label class="form-label" for="addCourse">${esc(t("p1_search_add_q"))}</label>
    <div class="form-row">
      <input id="addCourse" type="text" placeholder="${esc(t("p1_search_add_ph"))}" autocomplete="off">
      <button class="btn-ghost" data-action="add-course">${esc(t("p1_search_add_btn"))}</button>
    </div>
    ${pendingAddHtml()}
    ${customCoursesHtml()}
    ${trapHtml}
    ${flowFoot(nextRoute, t("next"))}
  </div>`;
}
function needsQ6(program) {
  const contract = contractFor(program.school.id);
  /* Unknown residency is not domestic: English applicability is
     undecided, so the English questions are asked instead of skipped. */
  return englishApplicability() !== "domestic" || !!(contract && contract.sat_required);
}
function screenQ6() {
  const program = currentProgram();
  if (!program) return null;
  const contract = contractFor(program.school.id);
  const applicability = englishApplicability();
  const intl = applicability !== "domestic";
  return `<div class="wrap flow">
    ${flowHead(6, 6, "chapter_situation", esc(t("p1_english_title")), esc(t("p1_english_sub")), "q5")}
    ${applicability === "unknown" ? `<p class="q-sub">${esc(t("q6_unknown_hint"))}</p>` : ""}
    ${intl ? `<h2 class="sub-q">${esc(t("p1_comp_q"))}</h2>
    <div class="options" role="radiogroup" aria-label="${esc(t("p1_comp_q"))}">
      ${[["two", "comp_two"], ["one", "comp_one"], ["none", "comp_none"], ["unknown", "ans_unknown"]].map(([v, k]) => optBtn("select-comp", v, t(k), state.comp === v)).join("")}
    </div>
    <label class="form-label" for="testScore">${esc(t("p1_test_q"))}</label>
    <input id="testScore" type="text" value="${esc(state.testScore || "")}" placeholder="TOEFL 100 / IELTS 7.0 / Duolingo 120" autocomplete="off">
    <p class="q-sub">${esc(t("q6_score_hint"))}</p>` : ""}
    ${contract && contract.sat_required ? `<label class="form-label" for="satScore">${esc(t("p1_sat_q"))}</label>
    <input id="satScore" type="text" value="${esc(state.satScore || "")}" placeholder="SAT 1500" autocomplete="off">` : ""}
    ${flowFoot("review", t("to_review"))}
  </div>`;
}
function termLabel(v) {
  return { "2027-fall": t("term_2027_fall"), "2028-spring": t("term_2028_spring"), "2028-fall": t("term_2028_fall"), later: t("term_later") }[v] || t("r_none");
}
function residencyLabel(v) {
  return { in: t("res_in"), out: t("res_out"), intl: t("res_intl"), unknown: t("res_unknown") }[v] || t("r_none");
}
function screenReview() {
  const program = currentProgram();
  if (!program) return null;
  const ev = evaluate(program);
  const rows = [
    [t("r_school"), program.school.name, "q1"],
    [t("r_major"), program.major.name, "q2"],
    [t("r_term"), termLabel(state.targetTerm), "q2"],
    [t("r_origin"), fromLabel(state.from) + (state.originState && (state.from === "cc" || state.from === "4yr") ? " · " + stateName(state.originState) : ""), "q3"],
    [t("r_residency"), residencyLabel(state.residency), "q3"],
    [t("r_gpa"), state.gpaExact ? String(state.gpaExact) : gpaLabel(state.gpa), "q4"],
    [t("r_credits"), state.credits ? String(state.credits) : t("r_none"), "q4"],
    [t("r_taken"), program.hasCourseData ? (ev.counts.reqDone + "/" + ev.counts.reqTotal) : t("q5_no_data_title"), "q5"]
  ];
  if (ev.english && ev.english.applicability !== "domestic") {
    const compLabel = { two: t("comp_two"), one: t("comp_one"), none: t("comp_none"), unknown: t("ans_unknown") }[state.comp] || t("r_none");
    rows.push([t("r_english"), compLabel + " · " + (state.testScore ? state.testScore : t("eng_score_none")), "q6"]);
  }
  return `<div class="wrap flow">
    ${flowHead(6, 6, "chapter_review", esc(t("review_title")), esc(t("review_sub")), needsQ6(program) ? "q6" : "q5")}
    <div class="review-list">
      ${rows.map(([label, value, route]) => `<div class="review-row">
        <span class="r-label">${esc(label)}</span><span class="r-value">${esc(value)}</span>
        <button data-action="go" data-route="${route}">${esc(t("edit"))}</button></div>`).join("")}
    </div>
    <div class="flow-foot">
      <div class="flow-error" id="flowError" role="alert"></div>
      <button class="btn-primary" data-action="finish-review">${esc(t("review_cta"))}</button>
      <p class="trust-line">${esc(t("review_trust"))}</p>
    </div>
  </div>`;
}
function gradeCardHtml(program, ev) {
  if (!ev.canGrade || !ev.grade) {
    const hold = ev.canGrade && !ev.grade;
    return `<div class="grade-card none">
      <div class="grade-title">${esc(t(hold ? "grade_hold_title" : "grade_none_title"))}</div>
      <p>${esc(t(hold ? "grade_hold_body" : "grade_none_body"))}</p>
      <p class="grade-not-prob">${esc(t("grade_not_prob"))}</p>
    </div>`;
  }
  const title = ev.gradeRange
    ? t("grade_range", { a: ev.gradeRange[0], b: ev.gradeRange[1] })
    : t("grade_" + ev.grade);
  const schedKey = { possible: "sched_possible", tight: "sched_tight", impossible: "sched_impossible", unknown: "sched_unknown" }[ev.schedule];
  return `<div class="grade-card grade-${ev.grade.toLowerCase()}">
    <div class="grade-top"><span class="grade-badge">${esc(ev.gradeRange ? ev.gradeRange[0] + "~" + ev.gradeRange[1] : ev.grade)}</span>
    <span class="sched-label">${esc(t(schedKey))}</span></div>
    <div class="grade-title">${esc(title)}</div>
    ${ev.position ? `<p class="grade-position">${esc(t("grade_position", { grade: ev.grade, pos: t("pos_" + ev.position) }))}</p>` : ""}
    <ul class="grade-reasons">${ev.reasons
      .filter((r) => !(ev.english && (ev.english.incomplete || ev.english.status === "fail") && /^reason_eng_|^eng_domestic/.test(r.key)))
      .map((r) => `<li>${esc(t(r.key, r.vars))}</li>`).join("")}</ul>
    ${ev.english && ev.english.incomplete ? `<p class="grade-incomplete">${esc(t("grade_incomplete_note"))}</p>` : ""}
    <p class="grade-up">↑ ${esc(t(ev.upKey))}</p>
    <p class="grade-not-prob">${esc(t("grade_not_prob"))}</p>
  </div>`;
}

function competitivenessHtml(program, ev) {
  const w = ev.weights;
  const chip = (strength) => {
    const key = { strong: "comp_strong", ok: "comp_ok", weak: "comp_weak", critical: "comp_weak", unknown: "comp_unknown", na: "comp_na" }[strength] || "comp_unknown";
    const cls = strength === "strong" || strength === "ok" ? "ok" : strength === "unknown" || strength === "na" ? "rec" : "miss";
    return `<span class="c-state ${cls}">${esc(t(key))}</span>`;
  };
  const weightLabel = (weight) => weight >= 15 ? "comp_weight_high" : weight >= 8 ? "comp_weight_mid" : weight > 0 ? "comp_weight_low" : "comp_weight_none";
  const row = (titleKey, strength, body, route, weight) => `<div class="course comp-row">
    <div class="course-top"><span class="c-name">${esc(t(titleKey))}</span>${chip(strength)}</div>
    ${weight !== undefined && w ? `<p class="comp-weight">${esc(t(weightLabel(weight)))}</p>` : ""}
    <p class="sec-sub">${body}</p>
    ${route ? `<button class="btn-ghost" data-action="go" data-route="${route}">${esc(t("comp_check_btn"))}</button>` : ""}
  </div>`;
  const mineLabel = state.gpaExact ? Number(state.gpaExact).toFixed(2) : (state.gpa && state.gpa !== "none" ? gpaLabel(state.gpa) : "-");
  const gpaBody = ev.admit
    ? esc(t("comp_gpa_range", { mine: mineLabel, range: ev.admit.label }))
    : esc(ev.gateGpa !== null ? t("comp_gpa_no_range", { min: ev.gateGpa }) : t("comp_gpa_no_range_nomin"));
  const gpaNext = ""; /* next actions live in the action plan above */
  const upperBody = ev.counts.recTotal
    ? esc(t("comp_upper_count", { done: ev.counts.recDone, total: ev.counts.recTotal })) +
      (ev.upperSource === "suggested" ? "<br>" + esc(t("comp_upper_suggested")) : "") +
      (ev.recMissingRaws.length ? "<br>" + esc(t("comp_upper_missing", { list: ev.recMissingRaws.slice(0, 4).join(", ") })) : "") +
      (ev.recUnknownCount && ev.upperSource === "official" ? "<br>" + esc(t("comp_upper_unknown", { n: ev.recUnknownCount })) : "")
    : esc(t("comp_upper_none"));
  const ecBody = esc(t(state.modules.ecDone ? "comp_ec_entered" : "comp_not_entered"));
  const essayBody = esc(t(state.modules.essayDone ? "comp_essay_entered" : "comp_not_entered"));
  return `<div class="section"><h2>${esc(t("comp_title"))}</h2>
    <p class="sec-sub">${esc(t("comp_sub"))}</p>
    <div class="course-list">
      ${row("comp_gpa", ev.strengths.gpa, gpaBody + gpaNext + (state.apIb === "some" ? "<br>" + esc(t("pf_apib_note")) : ""), null, w ? w.gpa : undefined)}
      ${row("comp_upper", ev.counts.recTotal ? ev.strengths.upper : "na", upperBody, ev.counts.recTotal ? "m1" : null, w ? w.upper : undefined)}
      ${row("comp_ec", w && w.ec === 0 ? "na" : ev.strengths.ec, ecBody, w && w.ec > 0 ? "m3" : null, w ? w.ec : undefined)}
      ${row("comp_essay", w && w.essay === 0 ? "na" : ev.strengths.essay, essayBody, w && w.essay > 0 ? "m4" : null, w ? w.essay : undefined)}
    </div></div>`;
}
function gateChecklistHtml(ev) {
  const statusLabel = { ok: "gate_ok", planned: "gate_planned", fail: "gate_fail", unknown: "gate_unknown" };
  return `<div class="section"><h2>${esc(t("gate_title"))}</h2>
    <div class="gate-list">${ev.gates.map((g) => `<div class="gate-row gate-${g.status}">
      <span>${esc(t(g.key))}${g.detail ? ` <small>${esc(g.detail)}</small>` : ""}</span>
      <span class="c-state ${g.status === "ok" ? "ok" : g.status === "fail" ? "miss" : "rec"}">${esc(t(statusLabel[g.status]))}</span>
    </div>`).join("")}</div></div>`;
}
function screenM1() {
  const target = state.targets[state.currentTarget];
  if (!target) return null;
  const program = resolveProgram(target.schoolId, target.majorId);
  if (!program) return null;
  const suggested = suggestedUpperCourses(program);
  return `<div class="wrap flow">
    <div class="flow-head"><h1 class="q-title">${esc(t("m1_title"))}</h1><p class="q-sub">${esc(t(suggested.length ? "m1_suggested_desc" : "m1_desc"))}</p></div>
    <div class="course-list">${program.recommendedCourses.length
      ? program.recommendedCourses.map((raw) => courseRowP1(raw, "recommended")).join("")
      : suggested.length
        ? suggested.map((raw) => courseRowP1(raw, "suggested")).join("")
        : `<div class="empty-state">${esc(t("roadmap_empty"))}</div>`}</div>
    <div class="flow-foot"><button class="btn-primary" data-action="go" data-route="result">${esc(t("m1_back"))}</button></div>
  </div>`;
}

/* ---------- result action plan (2026-12-28) ---------- */
function englishReqLine(eng) {
  if (!eng || eng.applicability === "domestic") return t("eng_domestic_na");
  const req = eng.req;
  if (!req) return t("eng_kind_unverified");
  const scores = englishScoresLabel(req), date = req.verified;
  if (req.kind === "min") return t("eng_kind_min", { scores, date });
  if (req.kind === "comp_only") return t("eng_kind_comp_only", { date });
  if (req.kind === "req_unverified") return t("eng_kind_req_unverified", { date });
  if (req.kind === "not_req") {
    if (req.note === "strong") return t("eng_kind_not_req_strong", { date });
    if (req.note === "typical") return t("eng_kind_not_req_typical", { scores, date });
    return t("eng_kind_not_req", { date });
  }
  if (req.kind === "rec_opt") {
    if (req.note === "middle") return t("eng_kind_rec_opt_middle", { scores, date });
    return t("eng_kind_rec_opt", { scores, date });
  }
  return scores ? t("eng_kind_rec_req", { scores, date }) : t("eng_kind_rec_req_nomin", { date });
}
function englishDetailLines(ev, compact) {
  const eng = ev.english;
  if (!eng) return [];
  const lines = [englishReqLine(eng)];
  if (eng.applicability === "domestic") return lines;
  const optional = eng.req && (eng.req.kind === "not_req" || eng.req.kind === "rec_opt");
  if (eng.req && eng.req.compWaiver === "two" && eng.req.kind !== "comp_only") lines.push(t("eng_waiver_two"));
  else if (eng.req && (eng.req.compWaiver === "possible" || state.comp === "two") && !optional)
    lines.push(t("eng_waiver_check"));
  if (state.comp && !optional) {
    const compLabel = { two: t("comp_two"), one: t("comp_one"), none: t("comp_none"), unknown: t("ans_unknown") }[state.comp];
    if (compLabel) lines.push(t("eng_comp_input", { comp: compLabel }));
  }
  /* Score line only where a score matters; the reason line below
     already carries the entered score when one was judged. */
  if (state.testScore && !eng.vars?.score) lines.push(t("eng_my_score", { score: state.testScore }));
  else if (!state.testScore && !optional) lines.push(t("eng_no_score_input"));
  if (!compact) {
    if (eng.reasonKey && eng.reasonKey !== "reason_eng_not_required") lines.push(t(eng.reasonKey, eng.vars || {}));
    if (eng.detailReasonKey && eng.detailReasonKey !== "reason_eng_not_required")
      lines.push(t(eng.detailReasonKey, eng.detailVars || {}));
    if (eng.nextKey) lines.push(t(eng.nextKey));
  }
  if (eng.req && eng.req.subscores && eng.status === "ok") lines.push(t("eng_subscore_note"));
  return lines;
}
function englishBannerHtml(ev) {
  const eng = ev.english;
  if (!eng || eng.applicability === "domestic" || (!eng.incomplete && eng.status !== "fail")) return "";
  const titleKey = eng.applicability === "unknown" ? "eng_banner_unknown_res_t"
    : eng.status === "fail" ? "eng_banner_fail_t" : "eng_banner_incomplete_t";
  const route = eng.applicability === "unknown" ? "q3" : "q6";
  return `<div class="eng-banner ${eng.status === "fail" ? "fail" : "warn"}" role="alert">
    <div class="eng-banner-title">${esc(t(titleKey))}</div>
    <p>${esc(t(eng.reasonKey, eng.vars || {}))}</p>
    <p>${esc(englishReqLine(eng))}</p>
    ${eng.nextKey ? `<p>${esc(t(eng.nextKey))}</p>` : ""}
    <button class="btn-ghost" data-action="go" data-route="${route}">${esc(t("comp_check_btn"))}</button>
  </div>`;
}
function planRisks(program, ev) {
  const risks = [];
  const eng = ev.english;
  if (eng && eng.status === "fail") risks.push(t("risk_eng_fail"));
  else if (eng && eng.incomplete) risks.push(t("risk_eng_incomplete"));
  if (!ev.canGrade) risks.push(t("risk_unverified"));
  if (ev.strengths.gpa === "weak" || ev.strengths.gpa === "critical") risks.push(t("risk_gpa_below"));
  const creditGate = ev.gates.find((g) => g.key === "gate_credits");
  if (creditGate && creditGate.status === "fail") risks.push(t("risk_credits"));
  if (ev.schedule === "tight" || ev.schedule === "impossible") risks.push(t("risk_schedule"));
  if (ev.counts.reqMissing) risks.push(t("risk_missing_req", { n: ev.counts.reqMissing }));
  if (ev.counts.reqUnknown) risks.push(t("risk_unknown_courses", { n: ev.counts.reqUnknown }));
  if (state.cBelow === "yes") risks.push(t("risk_cbelow"));
  if (Object.values(state.traps || {}).some((v) => v === "no" || v === "unknown")) risks.push(t("risk_trap"));
  const w = ev.weights;
  if (w && ((w.ec > 0 && (!state.modules.ecDone || ev.strengths.ec === "weak")) ||
            (w.essay > 0 && (!state.modules.essayDone || ev.strengths.essay === "weak")))) risks.push(t("risk_ec_essay"));
  return risks.slice(0, 3);
}
function actionPlanHtml(program, ev, target) {
  const w = ev.weights;
  const roadmap = buildRoadmap(program, target.planned)
    .map((term) => term.filter((it) =>
      (it.kind === "required" && ev.missingRaws.includes(it.raw)) ||
      (it.kind === "recommended" && ev.recMissingRaws.includes(it.raw))))
    .filter((term) => term.length);
  /* Suggested upper courses are not in the official roadmap; append
     them after required placement so the term suggestion still works. */
  const placedRec = new Set(roadmap.flat().map((it) => it.raw));
  for (const raw of ev.recMissingRaws.filter((r) => !placedRec.has(r))) {
    let term = roadmap.find((tm) => tm.length < 4); /* 4 courses per term cap */
    if (!term) { term = []; roadmap.push(term); }
    term.push({ raw, kind: "recommended" });
  }
  const termLabel = (i) => i === 0 ? t("plan_term_this") : i === 1 ? t("plan_term_next") : t("plan_term_later");
  const bannerShown = ev.english && (ev.english.incomplete || ev.english.status === "fail");
  const verdictReason = ev.reasons.find((r) => !(bannerShown && /^reason_eng_/.test(r.key))) || ev.reasons[0];
  const verdict = ev.grade
    ? (ev.gradeRange ? ev.gradeRange[0] + "~" + ev.gradeRange[1] : ev.grade) + " · " + t("grade_" + ev.grade) +
      (verdictReason ? " — " + t(verdictReason.key, verdictReason.vars) : "")
    : t("plan_verdict_no_grade");
  const courseLines = [];
  courseLines.push(ev.missingRaws.length ? t("plan_missing_list", { list: ev.missingRaws.join(", ") }) : t("plan_no_missing"));
  if (ev.unknownRaws.length) courseLines.push(t("plan_unknown_courses", { n: ev.unknownRaws.length, list: ev.unknownRaws.join(", ") }));
  if (ev.recMissingRaws.length) courseLines.push(t("plan_rec_missing", { list: ev.recMissingRaws.slice(0, 6).join(", ") }));
  if (ev.recUnknownRaws && ev.recUnknownRaws.length) courseLines.push(t("plan_rec_unconfirmed", { list: ev.recUnknownRaws.slice(0, 6).join(", ") }));
  if ((ev.recMissingRaws.length || (ev.recUnknownRaws || []).length) && ev.upperSource === "suggested") courseLines.push(t("plan_rec_suggested_note"));
  const mineLabel = state.gpaExact ? Number(state.gpaExact).toFixed(2) : (state.gpa && state.gpa !== "none" ? gpaLabel(state.gpa) : null);
  const gpaLines = [];
  if (!mineLabel) gpaLines.push(t("plan_gpa_no_input"));
  else if (ev.admit) {
    gpaLines.push(t("comp_gpa_range", { mine: mineLabel, range: ev.admit.label }));
    gpaLines.push(t("plan_gpa_target_range", { range: ev.admit.label }));
  } else if (ev.gateGpa !== null) {
    gpaLines.push(t("comp_gpa_no_range", { min: ev.gateGpa }));
    gpaLines.push(t("plan_gpa_target_min", { min: ev.gateGpa }));
  } else gpaLines.push(t("plan_gpa_no_target"));
  if (ev.strengths.gpa === "weak" || ev.strengths.gpa === "critical") gpaLines.push(t("comp_gpa_next"));
  const ecEssayLines = [];
  if (!w || (w.ec === 0 && w.essay === 0)) ecEssayLines.push(t("plan_ec_essay_na"));
  else {
    if (w.ec > 0) ecEssayLines.push(t(!state.modules.ecDone ? "comp_ec_notyet" : ev.strengths.ec === "weak" ? "comp_ec_weak_next" : ev.strengths.ec === "strong" ? "comp_ec_strong_next" : "comp_ec_ok_next"));
    if (w.essay > 0) ecEssayLines.push(t(!state.modules.essayDone ? "comp_essay_notyet" : ev.strengths.essay === "weak" ? "comp_essay_weak_next" : ev.strengths.essay === "strong" ? "comp_essay_strong_next" : "comp_essay_ok_next"));

  }
  const risks = planRisks(program, ev);
  const eng = ev.english;
  const thisChecks = [], nextChecks = [];
  if (roadmap[0] && roadmap[0].length) thisChecks.push(t("check_courses", { list: roadmap[0].map((it) => it.raw).join(", ") }));
  if (eng && eng.applicability === "unknown") thisChecks.push(t("check_residency"));
  else if (eng && (eng.status === "fail" || eng.incomplete)) {
    thisChecks.push(t(!eng.req || eng.reasonKey === "reason_eng_comp_waiver_unknown" || eng.reasonKey === "reason_eng_unverified"
      ? "check_eng_official" : "check_eng"));
  }
  if (ev.unknownRaws.length || ev.recUnknownCount) thisChecks.push(t("check_confirm_unknown"));
  if (ev.strengths.gpa === "weak" || ev.strengths.gpa === "critical") thisChecks.push(t("check_gpa"));
  if (w && w.ec > 0 && (!state.modules.ecDone || ev.strengths.ec === "weak")) thisChecks.push(t("check_ec"));
  if (w && w.essay > 0 && (!state.modules.essayDone || ev.strengths.essay === "weak")) thisChecks.push(t("check_essay"));
  if (roadmap[1] && roadmap[1].length) nextChecks.push(t("check_courses", { list: roadmap[1].map((it) => it.raw).join(", ") }));
  if (roadmap[2] && roadmap[2].length) nextChecks.push(termLabel(2) + ": " + roadmap[2].map((it) => it.raw).join(", "));
  const card = (titleKey, lines, extra) => `<div class="plan-card">
    <h3>${esc(t(titleKey))}</h3>
    <ul class="plan-lines">${lines.map((line) => `<li>${esc(line)}</li>`).join("")}</ul>
    ${extra || ""}</div>`;
  const termHtml = roadmap.length ? `<div class="plan-terms">${roadmap.slice(0, 4).map((term, i) =>
    `<div class="plan-term"><b>${esc(termLabel(i))}</b><span>${esc(term.map((it) => it.raw).join(", "))}</span></div>`).join("")}
    <p class="sec-sub">${esc(t("plan_roadmap_note"))}</p>
    <button class="btn-ghost plan-roadmap-btn" data-action="go" data-route="roadmap">${esc(t("roadmap_full_btn"))}</button></div>` : "";
  const ecEssayBtns = w && (w.ec > 0 || w.essay > 0) ? `<div class="plan-btns">
    ${w.ec > 0 ? `<button class="btn-ghost" data-action="go" data-route="m3">${esc(t("p2_m3_title"))}</button>` : ""}
    ${w.essay > 0 ? `<button class="btn-ghost" data-action="go" data-route="m4">${esc(t("p2_m4_title_essay"))}</button>` : ""}
  </div>` : "";
  const checkCol = (titleKey, items, emptyKey) => `<div class="plan-check-col">
    <h3>${esc(t(titleKey))}</h3>
    <div class="checklist">${(items.length ? items.slice(0, 5) : [t(emptyKey)]).map((item) =>
      `<div class="check-item"><span class="box" aria-hidden="true"></span><div>${esc(item)}</div></div>`).join("")}
    </div></div>`;
  const addCourses = [...ev.recMissingRaws, ...(ev.recUnknownRaws || [])].slice(0, 6);
  const essayKey = !w || w.essay === 0 ? "sum_essay_none" : w.essay >= 15 ? "sum_essay_high" : w.essay >= 8 ? "sum_essay_mid" : "sum_essay_low";
  const boost = [];
  if (eng && (eng.status === "fail" || eng.incomplete)) boost.push(t("check_eng"));
  if (ev.missingRaws.length) boost.push(t("check_courses", { list: ev.missingRaws.slice(0, 3).join(", ") }));
  if (ev.strengths.gpa === "weak" || ev.strengths.gpa === "critical") boost.push(t("check_gpa"));
  if (addCourses.length) boost.push(t("boost_upper"));
  if (w && w.ec > 0 && (!state.modules.ecDone || ev.strengths.ec === "weak")) boost.push(t("check_ec"));
  if (w && w.essay > 0 && (!state.modules.essayDone || ev.strengths.essay === "weak")) boost.push(t("check_essay"));
  const sumRow = (titleKey, body) => `<div class="sum-row"><b>${esc(t(titleKey))}</b><span>${esc(body)}</span></div>`;
  const summaryHtml = `<div class="plan-card sum-card"><h3>${esc(t("sum_title"))}</h3>
    ${sumRow("sum_grade", verdict)}
    ${sumRow("sum_courses", addCourses.length
      ? addCourses.join(", ") + " — " + t(ev.upperSource === "suggested" ? "sum_courses_suggested" : "sum_courses_official")
      : t("sum_courses_none"))}
    ${sumRow("sum_ec", w && w.ec > 0 && ecGuideFor(program) ? ecGuideFor(program) : t("sum_ec_none"))}
    ${sumRow("sum_essay", t(essayKey))}
    ${sumRow("sum_boost", boost.length ? boost.slice(0, 4).map((b, i) => (i + 1) + ". " + b).join("  ") : t("boost_none"))}
  </div>`;
  return `<div class="section plan-section"><h2>${esc(t("plan_title"))}</h2>
    <p class="sec-sub">${esc(t("plan_sub"))}</p>
    ${summaryHtml}
    <div class="plan-grid">
      ${card("plan_courses_t", courseLines, termHtml)}
      ${card("plan_gpa_t", gpaLines)}
      ${card("plan_english_t", englishDetailLines(ev, bannerShown))}
      ${card("plan_ec_essay_t", ecEssayLines, ecEssayBtns)}
      ${card("plan_risks_t", risks.length ? risks : [t("risk_none")])}
    </div>
    <h2 class="plan-check-title">${esc(t("plan_checklist_t"))}</h2>
    <div class="plan-check-grid">
      ${checkCol("check_this_t", thisChecks, "check_none")}
      ${checkCol("check_next_t", nextChecks, "check_next_none")}
    </div>
  </div>`;
}


/* ---------- alongside-school recommendations (2026-12-28) ----------
   Auxiliary to the target-school diagnosis. Only schools with a
   verified major in the same field are graded; unverified schools
   are never given a tier. Reuses the portfolio category matching
   and the same evaluate() engine on the entered profile. */
function recTierOf(ev, gpa) {
  const letter = ev && (ev.grade || (ev.gradeRange && ev.gradeRange[0]));
  if (!letter) return "unknown";
  if (ev.english && ev.english.status === "fail") return "reach";
  const gradePts = ({ A: 4, B: 3, C: 2, D: 1, E: 0 }[letter] || 0) - (ev.grade ? 0 : 1); /* held grade: range only */
  const group = pfGroupOf(ev, gpa);
  const groupPts = { stable: 2, match: 1, minpass: 1, unknown: 0, reach: -1 }[group] || 0;
  const total = gradePts + groupPts;
  return total >= 5 ? "stable" : total >= 3 ? "match" : "reach";
}
function recommendSchools(program) {
  const cat = majorCategoryOf(program.major.name) || state.majorCat;
  if (!cat) return { rows: [], cat: null };
  const gpa = gpaNumeric();
  const rows = [];
  for (const sid of VERIFIED_SCHOOL_IDS) {
    if (sid === program.school.id) continue;
    const school = schoolById(sid);
    if (!school) continue;
    const major = majorForCategory(school, cat, true);
    if (!major || !isVerifiedMajor(major.id)) continue;
    const p = resolveProgram(sid, major.id);
    if (!p || !p.verified || !p.hasData) continue;
    const ev = evaluate(p);
    if (!ev.canGrade || (!ev.grade && !ev.gradeRange)) continue;
    rows.push({ p, ev, tier: recTierOf(ev, gpa) });
  }
  const gradeRank = (r) => "ABCDE".indexOf(r.ev.grade || r.ev.gradeRange[0]);
  const byFit = (a, b) => gradeRank(a) - gradeRank(b) ||
    a.ev.counts.reqMissing - b.ev.counts.reqMissing ||
    a.ev.unknowns - b.ev.unknowns;
  const picks = [], used = new Set();
  for (const tier of ["stable", "match", "reach"]) {
    const best = rows.filter((r) => r.tier === tier && !used.has(r.p.school.id)).sort(byFit)[0];
    if (best) { picks.push(best); used.add(best.p.school.id); }
  }
  for (const r of [...rows].sort(byFit)) {
    if (picks.length >= 3) break;
    if (!used.has(r.p.school.id)) { picks.push(r); used.add(r.p.school.id); }
  }
  const tierOrder = { stable: 0, match: 1, reach: 2 };
  picks.sort((a, b) => tierOrder[a.tier] - tierOrder[b.tier] || byFit(a, b));
  return { rows: picks.slice(0, 3), cat, candidates: rows.length };
}
function recommendationsHtml(program, ev) {
  const { rows } = recommendSchools(program);
  const mineLabel = state.gpaExact ? Number(state.gpaExact).toFixed(2)
    : (state.gpa && state.gpa !== "none" ? gpaLabel(state.gpa) : "-");
  const card = (r) => {
    const e = r.ev, eng = e.english;
    const gpaLine = e.admit ? t("rec_gpa_range", { mine: mineLabel, range: e.admit.label })
      : e.gateGpa !== null ? t("rec_gpa_min", { min: e.gateGpa }) : t("rec_gpa_none");
    const engLine = !eng || eng.applicability === "domestic" || eng.status === "na" ? null
      : eng.status === "fail" ? t(eng.reasonKey, eng.vars || {})
      : eng.incomplete ? t("rec_english_unknown")
      : eng.req && (eng.req.kind === "not_req" || eng.req.kind === "rec_opt") ? t("rec_english_na")
      : t("rec_english_ok");
    return `<div class="course rec-card">
      <div class="course-top"><span class="c-name">${esc(r.p.school.name)}</span>
        <span class="c-state ${r.tier === "stable" ? "ok" : r.tier === "match" ? "rec" : "miss"}">${esc(t("rec_tier_" + r.tier))}</span></div>
      <p class="sec-sub">${esc(r.p.major.name)} · ${esc(t("rec_grade", { grade: e.gradeRange ? e.gradeRange[0] + "~" + e.gradeRange[1] : e.grade }))}</p>
      <ul class="plan-lines">
        <li>${esc(gpaLine)}</li>
        <li>${esc(t("rec_req_done", { done: e.counts.reqDone + e.counts.reqPlanned, total: e.counts.reqTotal, missing: e.counts.reqMissing }))}</li>
        ${engLine ? `<li>${esc(engLine)}</li>` : ""}
        ${e.unknowns ? `<li>${esc(t("rec_unknowns", { n: e.unknowns }))}</li>` : ""}
      </ul>
      <button class="btn-ghost pf-card-cta" data-action="pf-pick" data-source="result-rec" data-school="${esc(r.p.school.id)}" data-major="${esc(r.p.major.id)}">${esc(t("pf_check_courses"))}</button>
    </div>`;
  };
  return `<div class="section"><h2>${esc(t("rec_title"))}</h2>
    <p class="sec-sub">${esc(t("rec_sub"))}</p>
    ${rows.length ? `<div class="course-list">${rows.map(card).join("")}</div>` : ""}
    ${rows.length < 3 ? `<p class="sec-sub" style="margin-top:10px">${esc(rows.length ? t("rec_few", { n: rows.length }) : t("rec_none"))}</p>` : ""}
  </div>`;
}


/* ---------- admission terms (spring entry) ----------
   Structured from deadlineFall/deadlineSpring lines already verified
   in transfer-stats.js. FALL_ONLY ids are exactly the verified
   schools whose spring line says N/A / fall only. Schools whose
   school-level data is not verified yet, plus ambiguous spring
   lines, stay "unverified" — never invented. */
const FALL_ONLY_SCHOOL_IDS = new Set([
  "columbia-university-fafc3474", "uc-san-diego-bc540bcb", "uc-irvine-a176fec7",
  "cornell-university-30aa90f4", "uc-berkeley-362f972e", "unc-chapel-hill-d480815f",
  "stanford-university-269fc60a", "yale-university-af30ac76", "harvard-university-cdd16461",
  "northwestern-university-4a946cb3", "university-of-chicago-f7a9cb32", "duke-university-296f426b",
  "cal-poly-san-luis-obispo-060450c5", "ucla", "uc-davis", "uc-santa-barbara",
  "uc-santa-cruz", "vanderbilt-university-b8a7c293"
]);
const TERM_UNVERIFIED_SCHOOL_IDS = new Set([
  "johns-hopkins-university-6f689cc1", "california-institute-of-technology-80ddec2a",
  "arizona-state-university-4e79aa20", "stony-brook-university-6ae372f8",
  "university-of-georgia-9fd24e81", "university-at-buffalo-3cd4e2a8",
  "north-carolina-state-university-1b2c3d4e", "uc-riverside",
  "usc-university-of-southern-california-608be272" /* spring line ambiguous */
]);
function admissionTermInfo(schoolId) {
  const stats = statsFor(schoolId);
  if (!stats || TERM_UNVERIFIED_SCHOOL_IDS.has(schoolId)) {
    return { status: "unverified", deadlineFall: null, deadlineSpring: null };
  }
  const deadlineFall = cleanStatValue(stats.deadlineFall);
  const deadlineSpring = cleanStatValue(stats.deadlineSpring);
  if (FALL_ONLY_SCHOOL_IDS.has(schoolId)) return { status: "fall_only", deadlineFall, deadlineSpring: null };
  if (!deadlineSpring || /공식 확인 필요/.test(deadlineSpring)) {
    return { status: "unverified", deadlineFall, deadlineSpring: null };
  }
  const limited = /only|limited|not all|closed|varies|dependent|특정|제한/i.test(deadlineSpring) ||
    (schoolId === "mit-7abc1a23" && englishApplicability() === "intl");
  return { status: limited ? "spring_limited" : "spring_open", deadlineFall, deadlineSpring };
}
function termWarningHtml(program) {
  if (state.targetTerm !== "2028-spring") return "";
  const info = admissionTermInfo(program.school.id);
  if (info.status === "spring_open") return "";
  const titleKey = info.status === "fall_only" ? "term_spring_closed_t"
    : info.status === "spring_limited" ? "term_spring_limited_t" : "term_spring_unverified_t";
  const body = info.status === "fall_only"
    ? t("term_spring_closed_b", { fall: t("term_alt_fall"),
        deadline: info.deadlineFall ? t("term_fall_deadline", { deadline: info.deadlineFall }) : "" })
    : t(info.status === "spring_limited" ? "term_spring_limited_b" : "term_spring_unverified_b");
  return `<div class="eng-banner term-banner ${info.status === "fall_only" ? "fail" : "warn"}" role="alert">
    <div class="eng-banner-title">${esc(t(titleKey))}</div><p>${esc(body)}</p></div>`;
}


/* ---------- execution-plan preview (paid design, 2026-12-28) ----------
   SAT/ACT rows appear only where the verified advising note says
   scores are required for transfer applicants. No official minimum
   is confirmed for these schools in our data, so no target score
   is invented. Test-optional / unverified schools get no SAT row. */
const SAT_REQUIRED_SCHOOLS = {
  "mit-7abc1a23": { verified: "2026-12-23" },
  "stanford-university-269fc60a": { verified: "2026-12-23" },
  "yale-university-af30ac76": { verified: "2026-12-23" },
  "harvard-university-cdd16461": { verified: "2026-12-23" },
  "university-of-notre-dame-e9fb210a": { verified: "2026-12-24", fromTerm: "2028-fall" }
};
function satRequirementFor(schoolId) {
  const r = SAT_REQUIRED_SCHOOLS[schoolId];
  if (!r) return null;
  if (r.fromTerm && state.targetTerm !== r.fromTerm && state.targetTerm !== "later") return null;
  return r;
}
/* Final-GPA target with explicit credit assumptions. Target is the
   published admitted-range low end, or the official minimum when no
   range is published; no target is invented without either. */
function gpaTargetPlan(ev) {
  const target = ev.admit ? ev.admit.lo
    : (ev.gateGpa !== null && ev.gateGpa !== undefined ? ev.gateGpa : null);
  const info = pfGpaInfo();
  if (target === null) return { kind: "no_target" };
  if (!info) return { kind: "no_input", target };
  const done = parseFloat(state.credits) > 0 ? parseFloat(state.credits) : 60;
  const left = termsLeft();
  const remain = left !== null && left > 0 ? Math.min(60, Math.max(15, left * 15)) : 30;
  const mine = info.lo; /* range input: conservative low end */
  const need = (target * (done + remain) - mine * done) / remain;
  const maxFinal = (mine * done + 4.0 * remain) / (done + remain);
  const fmt = (v) => v.toFixed(2);
  if (mine >= target) return { kind: "maintain", mine: fmt(mine), target: fmt(target), done, remain };
  if (need <= 4.0) return { kind: "calc", mine: fmt(mine), target: fmt(target), done, remain, need: fmt(need) };
  return { kind: "max", mine: fmt(mine), target: fmt(target), done, remain, max: fmt(maxFinal) };
}
let execUnlocked = false; /* session only; refresh relocks */
function setExecUnlocked(v) { execUnlocked = !!v; }
function executionPreviewHtml(program, ev, target) {
  if (!execUnlocked) {
    /* Locked: real plan content is not rendered at all, so it cannot
       leak via screen reader, copy, or view-source of the DOM. */
    const ph = ["exec_courses", "exec_gpa", "exec_ec", "exec_english", "exec_whatif"]
      .map((k) => `<div class="sum-row"><b>${esc(t(k))}</b><span class="exec-ph" aria-hidden="true"></span></div>`).join("");
    return `<div class="section"><div class="plan-card sum-card exec-locked">
      <h3>${esc(t("exec_title"))}</h3>
      <div class="exec-blur" aria-hidden="true" inert>${ph}</div>
      <div class="exec-overlay">
        <b>${esc(t("exec_locked_title"))}</b>
        <p>${esc(t("exec_locked_body"))}</p>
        <button class="btn-primary" data-action="exec-unlock">${esc(t("exec_unlock_btn"))}</button>
      </div>
    </div></div>`;
  }
  const roadmap = buildRoadmap(program, target.planned)
    .map((term) => term.filter((it) =>
      (it.kind === "required" && ev.missingRaws.includes(it.raw)) ||
      (it.kind === "recommended" && ev.recMissingRaws.includes(it.raw))))
    .filter((term) => term.length);
  const firstTerm = roadmap[0] ? roadmap[0].map((it) => it.raw) : [];
  const gp = gpaTargetPlan(ev);
  const gpaLine = gp.kind === "calc" ? t("exec_gpa_calc", gp)
    : gp.kind === "maintain" ? t("exec_gpa_maintain", gp)
    : gp.kind === "max" ? t("exec_gpa_max", gp)
    : gp.kind === "no_input" ? t("exec_gpa_no_input") : t("exec_gpa_no_target");
  const sat = satRequirementFor(program.school.id);
  const row = (titleKey, body) => `<div class="sum-row"><b>${esc(t(titleKey))}</b><span>${esc(body)}</span></div>`;
  return `<div class="section"><div class="plan-card sum-card">
    <h3>${esc(t("exec_title"))}</h3>
    <p class="sec-sub">${esc(t("exec_sub"))} ${esc(t("exec_unlocked_note"))}</p>
    ${row("exec_courses", firstTerm.length ? t("exec_courses_sample", { list: firstTerm.join(", ") }) : t("exec_courses_none"))}
    ${row("exec_gpa", gpaLine)}
    ${row("exec_ec", ev.weights && ev.weights.ec > 0 && ecGuideFor(program) ? ecGuideFor(program) : t("sum_ec_none"))}
    ${row("exec_english", englishReqLine(ev.english))}
    ${sat ? row("exec_sat", t("exec_sat_required", { date: sat.verified })) : ""}
    ${row("exec_whatif", t("exec_whatif_body"))}
    <div class="plan-btns">
      ${ev.canGrade ? `<button class="btn-ghost" data-action="go" data-route="whatif">${esc(t("wi_btn"))}</button>` : ""}
      <button class="btn-ghost" data-action="go" data-route="pricing">${esc(t("exec_cta"))}</button>
    </div>
  </div></div>`;
}

function screenResult() {
  const target = state.targets[state.currentTarget];
  if (!target) return null;
  const program = resolveProgram(target.schoolId, target.majorId);
  if (!program) return null;
  const d = diagnose(program, target.planned);
  const ev = evaluate(program);
  const miss = ev.counts.reqMissing + ev.counts.reqUnknown;
  const noData = !program.hasData;
  let aha;
  if (ev.english && ev.english.status === "fail") aha = esc(t("aha_eng_fail"));
  else if (noData) aha = esc(t("result_no_data_big"));
  else if (ev.grade === "E") aha = esc(t("aha_gate", { reason: t("sched_impossible") }));
  else if (miss === 0) aha = esc(t("aha_all_met"));
  else if (!ev.missingRaws.length) aha = esc(t("aha_unknown_only", { n: ev.unknownRaws.length }));
  else {
    /* First course named must match the roadmap's first term, not the
       raw requirement-list order (UCSD lists Linear Algebra first). */
    const roadmapFirst = buildRoadmap(program, target.planned)
      .flat().find((it) => it.kind === "required" && ev.missingRaws.includes(it.raw));
    const first = roadmapFirst ? roadmapFirst.raw : (ev.missingRaws[0] || "");
    aha = esc(t("aha_deadline", { n: ev.missingRaws.length, terms: termsLeft() !== null ? termsLeft() : "?", course: first }));
  }
  const tabs = state.targets.length > 1 ? `<div class="target-tabs" role="tablist">
    ${state.targets.map((tg, i) => {
      const s = schoolById(tg.schoolId);
      return `<button class="target-tab ${i === state.currentTarget ? "active" : ""}" role="tab" aria-selected="${i === state.currentTarget}" data-action="target-tab" data-value="${i}">${esc(s ? s.name : tg.schoolId)}</button>`;
    }).join("")}</div>` : "";
  const reqItems = program.requiredCourses.map((raw) => ({ raw, status: labAdjustedStatus(raw, courseStatusOf(raw)) }));
  const reqSorted = [...reqItems].sort((a, b) => (a.status === "done" ? 1 : 0) - (b.status === "done" ? 1 : 0));
  const statusState = { done: ["state_met", "ok"], planned: ["state_planned", "rec"], missing: ["state_missing", "miss"], unknown: ["st_unknown", "rec"] };
  return `<div class="wrap">
    ${tabs}
    <div class="result-head">
      <div class="result-kicker">${esc(t("result_kicker", { school: program.school.name, major: program.major.name }))} ${badgeHtml(program.verified)}</div>
      <h1 class="result-big aha">${aha}</h1>
      <p class="result-limit">${esc(t(noData ? "result_limit_nodata" : "result_limit"))}</p>
    </div>
    ${termWarningHtml(program)}
    ${englishBannerHtml(ev)}
    ${gradeCardHtml(program, ev)}
    ${ev.canGrade ? `<div class="wi-entry-top">
      <button class="btn-primary wi-btn" data-action="go" data-route="whatif">${esc(t("wi_btn"))}</button>
      <p class="sec-sub">${esc(t("wi_btn_sub"))}</p>
    </div>` : ""}
    ${actionPlanHtml(program, ev, target)}
    ${recommendationsHtml(program, ev)}
    ${executionPreviewHtml(program, ev, target)}
    ${competitivenessHtml(program, ev)}
    ${verifyCardHtml(program)}
    ${gateChecklistHtml(ev)}
    ${program.requiredCourses.length ? `<div class="section">
      <h2>${esc(t("sec_required"))}</h2>
      <p class="sec-sub">${esc(t("sec_required_sub"))} ${ev.unknowns ? esc(t("unknown_n", { n: ev.unknowns })) : ""}</p>
      <div class="course-list">${reqSorted.map((r) => {
        const [labelKey, cls] = statusState[r.status || "unknown"];
        return `<div class="course"><div class="course-top"><span class="c-name">${esc(r.raw)}</span>
          <span class="c-state ${cls}">${esc(t(labelKey))}</span></div>
          <div class="course-bottom"><span class="c-why">${esc(t("why_required"))}</span></div></div>`;
      }).join("")}</div>
    </div>` : ""}
    ${gpaCompareHtml(program)}
    ${(() => {
      const hist = (state.gradeHistory || []).filter((h) => h.schoolId === program.school.id && h.majorId === program.major.id);
      if (!hist.length || !ev.grade) return "";
      const nowLabel = ev.gradeRange ? ev.gradeRange[0] + "~" + ev.gradeRange[1] : ev.grade;
      const prev = hist.length >= 2 ? hist[hist.length - 2] : null;
      const body = prev
        ? (prev.grade !== nowLabel ? t("rd_change", { prev: prev.grade, date: prev.date, now: nowLabel }) : t("rd_same", { grade: nowLabel, date: prev.date }))
        : t("rd_first");
      return `<div class="section"><h2>${esc(t("rd_title"))}</h2><p class="sec-sub">${esc(body)}</p></div>`;
    })()}
    ${modulesSectionHtml(program, ev)}
    ${shareCardHtml(program, ev)}
    <div class="section"><h2>${esc(t("p2_ics_title"))}</h2>
      <p class="sec-sub">${esc(t("p2_ics_desc"))}</p>
      <button class="btn-ghost" data-action="ics-download">${esc(t("p2_ics_btn"))}</button>
      <h2 style="margin-top:20px">${esc(t("p2_alert_title"))}</h2>
      <p class="sec-sub">${esc(t("p2_alert_desc"))}</p>
      ${waitlistFormHtml("result", true)}
    </div>
    <div class="section"><h2>${esc(t("source_title"))}</h2>
      <div class="source-box">
        ${t(program.verified ? "source_basis" : "source_basis_unverified", { school: program.school.name, major: program.major.name })}
        ${program.verified && program.verifiedDate ? `<br>${t("source_date", { date: program.verifiedDate })}` : ""}
        ${(program.sources && program.sources.length ? program.sources : (program.source ? [program.source] : [])).map(s => `<br><a href="${esc(s)}" target="_blank" rel="noopener">${esc(s)}</a>`).join("")}
      </div></div>
    <div class="result-actions">
      ${program.hasCourseData ? `<button class="btn-primary" data-action="go" data-route="roadmap">${esc(t("act_roadmap"))}</button>` : ""}
      <button class="btn-ghost" data-action="other-school">${esc(t("act_other_school"))}</button>
      <button class="btn-ghost" data-action="explore-school" data-value="${esc(program.school.id)}">${esc(t("act_explore_major"))}</button>
    </div>
    <div class="pass-card">
      <div class="p-kicker">${esc(t("pass_kicker"))}</div>
      <h3>${esc(t("pass_title"))}</h3><p>${esc(t("pass_body"))}</p>
      <button class="btn-primary" data-action="go" data-route="pricing">${esc(t("pass_cta"))}</button>
    </div>
    <div class="result-actions">
      <button class="btn-ghost" data-action="rediagnose" data-value="result">${esc(t("pf_rediagnose"))}</button>
      ${state.majorCat ? `<button class="btn-ghost" data-action="go" data-route="portfolio">${esc(t("pf_back_portfolio"))}</button>` : ""}
    </div>
    <div class="result-foot">${esc(t("result_saved_note"))}<br>
      <button data-action="go" data-route="q5">${esc(t("act_redo_courses"))}</button>
    </div>
  </div>`;
}


/* ================= P2: precision modules, compare, transcript, micro ================= */
function gradeLabelOf(ev) {
  if (!ev || !ev.grade) return "—";
  return ev.gradeRange ? ev.gradeRange[0] + "~" + ev.gradeRange[1] : ev.grade;
}
function moduleProgram() {
  const target = state.targets[state.currentTarget];
  if (!target) return null;
  return resolveProgram(target.schoolId, target.majorId);
}
function moduleHead(titleKey, descKey) {
  return `<div class="flow-head"><h1 class="q-title">${esc(t(titleKey))}</h1><p class="q-sub">${esc(t(descKey))}</p></div>`;
}
function moduleFoot() {
  return `<div class="flow-foot"><button class="btn-primary" data-action="module-save">${esc(t("p2_module_save"))}</button></div>`;
}
function screenM2() {
  const program = moduleProgram();
  if (!program) return null;
  const done = [...program.requiredCourses]
    .filter((raw, i, arr) => arr.indexOf(raw) === i && courseStatusOf(raw) === "done");
  const ev = evaluate(program);
  return `<div class="wrap flow">${moduleHead("p2_m2_title", "p2_m2_desc")}
    <div class="course-list">${done.map((raw) => `
      <button class="opt ${(state.modules.belowB || []).includes(raw) ? "selected" : ""}" aria-pressed="${(state.modules.belowB || []).includes(raw)}"
        data-action="below-toggle" data-raw="${esc(encodeURIComponent(raw))}"><span>${esc(raw)}</span><span class="check" aria-hidden="true">✓</span></button>`).join("")}
    </div>
    <button class="opt ${state.modules.gradesDone && !(state.modules.belowB || []).length ? "selected" : ""}" data-action="below-none">${esc(t("p2_m2_none"))}<span class="check" aria-hidden="true">✓</span></button>
    ${ev.prereqGpa !== null ? `<p class="sec-sub" style="margin-top:12px">${esc(t("p2_prereq_gpa", { gpa: ev.prereqGpa.toFixed(2) }))}</p>` : ""}
    ${moduleFoot()}</div>`;
}
function screenM3() {
  const program = moduleProgram();
  if (!program) return null;
  const contract = contractFor(program.school.id);
  const w = contract ? weightsFor(contract) : null;
  if (w && w.ec === 0) {
    return `<div class="wrap flow">${moduleHead("p2_m3_title", "p2_m3_not_needed")}
      <div class="flow-foot"><button class="btn-primary" data-action="go" data-route="result">${esc(t("m1_back"))}</button></div></div>`;
  }
  const cats = [["research", "ec_research"], ["tutor", "ec_tutor"], ["club", "ec_club"], ["work", "ec_work"], ["volunteer", "ec_volunteer"], ["competition", "ec_competition"], ["none", "ec_none"]];
  const chipRow = (action, options, current) => `<div class="status-chips" role="radiogroup">${options.map(([v, k]) =>
    `<button class="status-chip ${current === v ? "selected" : ""}" data-action="${action}" data-value="${v}">${esc(t(k))}</button>`).join("")}</div>`;
  const ecGuide = ecGuideFor(program);
  return `<div class="wrap flow">${moduleHead("p2_m3_title", "p2_m3_desc")}
    ${ecGuide ? `<p class="sec-sub ec-guide">${esc(ecGuide)}</p>` : ""}
    <h2 class="sub-q">${esc(t("p2_ec_q"))}</h2>
    <div class="options">${cats.map(([v, k]) => `
      <button class="opt ${(state.modules.ecCats || []).includes(v) ? "selected" : ""}" aria-pressed="${(state.modules.ecCats || []).includes(v)}"
        data-action="ec-cat" data-value="${v}"><span>${esc(t(k))}</span><span class="check" aria-hidden="true">✓</span></button>`).join("")}
    </div>
    <h2 class="sub-q">${esc(t("p2_ec_duration_q"))}</h2>
    ${chipRow("ec-duration", [["short", "ec_dur_short"], ["term", "ec_dur_term"], ["long", "ec_dur_long"]], state.modules.ecDuration)}
    <h2 class="sub-q">${esc(t("p2_ec_role_q"))}</h2>
    ${chipRow("ec-role", [["member", "ec_role_member"], ["leader", "ec_role_leader"], ["founder", "ec_role_founder"]], state.modules.ecRole)}
    <h2 class="sub-q">${esc(t("p2_ec_related_q"))}</h2>
    ${chipRow("ec-related", [["yes", "ans_yes"], ["no", "ans_no"], ["unknown", "ans_unknown"]], state.modules.ecRelated)}
    <h2 class="sub-q">${esc(t("p2_ec_outcome_q"))}</h2>
    ${chipRow("ec-outcome", [["none", "ec_outcome_none"], ["participated", "ec_outcome_participated"], ["award", "ec_outcome_award"]], state.modules.ecOutcome)}
    ${moduleFoot()}</div>`;
}
function screenM4() {
  const program = moduleProgram();
  if (!program) return null;
  const contract = contractFor(program.school.id);
  const w = contract ? weightsFor(contract) : null;
  const chipRow = (action, options, current) => `<div class="status-chips" role="radiogroup">${options.map(([v, k]) =>
    `<button class="status-chip ${current === v ? "selected" : ""}" data-action="${action}" data-value="${v}">${esc(t(k))}</button>`).join("")}</div>`;
  const yn = [["yes", "ans_yes"], ["no", "ans_no"], ["unknown", "ans_unknown"]];
  return `<div class="wrap flow">${moduleHead(w && w.rec > 0 ? "p2_m4_title" : "p2_m4_title_essay", "p2_m4_desc")}
    <h2 class="sub-q">${esc(t("p2_essay_topic_q"))}</h2>
    ${chipRow("essay-topic", [["yes", "essay_topic_yes"], ["no", "essay_topic_no"]], state.modules.essayTopic)}
    ${w && w.structure === "holistic" ? `<h2 class="sub-q">${esc(t("p2_essay_why_q"))}</h2>${chipRow("essay-why", yn, state.modules.essayWhy)}` : ""}
    <h2 class="sub-q">${esc(t("p2_essay_status_q"))}</h2>
    ${chipRow("essay-status", [["none", "essay_st_none"], ["draft", "essay_st_draft"], ["revised", "essay_st_revised"]], state.modules.essayStatus)}
    <h2 class="sub-q">${esc(t("p2_essay_feedback_q"))}</h2>
    ${chipRow("essay-feedback", yn, state.modules.essayFeedback)}
    ${w && w.rec > 0 ? `<h2 class="sub-q">${esc(t("p2_rec_q"))}</h2>${chipRow("rec-status", [["yes", "rec_yes"], ["asking", "rec_asking"], ["no", "rec_no"]], state.modules.recStatus)}` : ""}
    ${moduleFoot()}</div>`;
}
/* Verified bundle comparison: same major name across the verified island.
   Schools without a verified version of the major are excluded from the
   course comparison entirely (never shown as "easier"). */
const BUNDLE_SCHOOL_IDS = ["ucla", "uc-berkeley-362f972e", "uc-san-diego-bc540bcb", "uc-irvine-a176fec7", "georgia-tech-776cb90e", "university-of-michigan-cc40378b"];
function majorSlugKey(name) {
  return slugifyName(name).replace(/-cse-dept$/, "").replace(/-coe$/, "").replace(/-lsa$/, "");
}
function bundlePrograms(program) {
  const want = majorSlugKey(program.major.name);
  const out = [];
  for (const sid of BUNDLE_SCHOOL_IDS) {
    const school = schoolById(sid);
    if (!school) continue;
    const majors = visibleMajors(school).filter((m) => isVerifiedMajor(m.id));
    const major = majors.find((m) => majorSlugKey(m.name) === want)
      || majors.find((m) => majorSlugKey(m.name).endsWith("-" + want))
      || majors.find((m) => want.endsWith("-" + majorSlugKey(m.name)));
    if (!major) continue;
    const p = resolveProgram(sid, major.id);
    if (p && p.hasData) out.push(p);
  }
  return out;
}
function screenCompare() {
  const program = moduleProgram();
  if (!program) return null;
  const bundle = bundlePrograms(program);
  if (bundle.length < 2) {
    return `<div class="wrap flow">${moduleHead("p2_compare_title", "p2_compare_blocked")}
      ${waitlistFormHtml("compare")}
      <div class="flow-foot"><button class="btn-ghost" data-action="go" data-route="result">${esc(t("m1_back"))}</button></div></div>`;
  }
  const rows = bundle.map((p) => ({ p, ev: evaluate(p) }));
  const unlockMap = new Map();
  for (const { ev } of rows) {
    for (const raw of ev.missingRaws) {
      const ids = canonicalIds(raw);
      const key = ids.length ? ids[0] : normalizeText(raw);
      if (!unlockMap.has(key)) unlockMap.set(key, { raw, schools: new Set() });
      unlockMap.get(key).schools.add(ev.contract ? p_schoolKey(rows, ev) : raw);
    }
  }
  const unlocks = [...unlockMap.values()]
    .map((u) => ({ raw: u.raw, n: u.schools.size }))
    .filter((u) => u.n >= 2).sort((a, b) => b.n - a.n).slice(0, 5);
  return `<div class="wrap">${moduleHead("p2_compare_title", "p2_compare_desc")}
    <div class="compare-table" role="table">
      ${rows.map(({ p, ev }) => `<div class="compare-row" role="row">
        <span class="compare-school">${esc(p.school.name)} ${badgeHtml(true)}</span>
        <span>${esc(t("p2_compare_missing"))} <b>${ev.counts.reqMissing}</b>/${ev.counts.reqTotal}${ev.counts.reqPlanned ? " · " + esc(t("state_planned")) + " " + ev.counts.reqPlanned : ""}${ev.counts.reqUnknown ? " · " + esc(t("unknown_n", { n: ev.counts.reqUnknown })) : ""}</span>
        <span>${esc(t("p2_compare_grade"))} <b>${esc(ev.grade ? gradeLabelOf(ev) : ev.canGrade ? t("p2_grade_hold") : t("grade_none_title"))}</b></span>
      </div>`).join("")}
    </div>
    ${unlocks.length ? `<div class="section"><h2>${esc(t("p2_unlocks_title"))}</h2>
      ${unlocks.map((u) => `<p class="sec-sub">${esc(t("p2_unlocks_body", { course: u.raw, n: u.n }))}</p>`).join("")}</div>` : ""}
    <div class="flow-foot"><button class="btn-ghost" data-action="go" data-route="result">${esc(t("m1_back"))}</button></div>
  </div>`;
}
function p_schoolKey(rows, ev) {
  const row = rows.find((r) => r.ev === ev);
  return row ? row.p.school.id : "?";
}
/* Transcript text paste: mask ID/birthdate-like patterns on-device first,
   parse course lines, confirm table, never auto-apply, never store raw. */
let transcriptRows = [];
function maskSensitive(text) {
  return String(text || "")
    .replace(/[\w.+-]+@[\w-]+\.[\w.]+/g, "[masked]")
    .replace(/\b\d{3}-\d{2}-\d{4}\b/g, "[masked]")
    .replace(/\b\d{4}[-/.]\d{1,2}[-/.]\d{1,2}\b/g, "[masked]")
    .replace(/\b\d{1,2}[-/.]\d{1,2}[-/.]\d{2,4}\b/g, "[masked]")
    .replace(/\b\d{2,4}-\d{2,4}-\d{2,4}\b/g, "[masked]")
    .replace(/\b\d{6,}\b/g, "[masked]");
}
function parseTranscriptText(text) {
  const masked = maskSensitive(text);
  const rows = [];
  for (const line of masked.split(/\n+/)) {
    const clean = line.trim();
    if (!clean) continue;
    const code = clean.match(/\b([A-Z]{2,5})\s?(\d{2,4}[A-Z]?)\b/);
    const grade = clean.match(/(A\+|A-|A|B\+|B-|B|C\+|C-|C|D\+|D|F|P|NP)\s*$/i) ||
      clean.match(/(A\+|A-|A|B\+|B-|B|C\+|C-|C|D\+|D|F)(?=\s+\d)/i);
    if (!code && !grade) continue;
    const name = clean.replace(/\s+/g, " ").trim();
    rows.push({ raw: name, code: code ? code[1] + " " + code[2] : "", grade: grade ? grade[1].toUpperCase() : "", picked: false });
    if (rows.length >= 60) break;
  }
  return rows;
}
function transcriptHtml() {
  return `<div class="section">
    <h2>${esc(t("p2_transcript_title"))}</h2>
    <p class="sec-sub">${esc(t("p2_transcript_desc"))}</p>
    <label class="sr-only" for="transcriptText">${esc(t("p2_transcript_title"))}</label>
    <textarea id="transcriptText" rows="6" placeholder="${esc(t("p2_transcript_ph"))}" autocomplete="off"></textarea>
    <p class="sec-sub">${esc(t("p2_transcript_file_note"))}</p>
    <button class="btn-ghost" data-action="transcript-parse">${esc(t("p2_transcript_parse"))}</button>
    <div id="transcriptConfirm">${transcriptRows.length ? transcriptConfirmHtml() : ""}</div>
  </div>`;
}
function transcriptConfirmHtml() {
  if (!transcriptRows.length) return `<p class="sec-sub">${esc(t("p2_transcript_none"))}</p>`;
  return `<h2 class="sub-q">${esc(t("p2_transcript_confirm_title"))}</h2>
    <p class="sec-sub">${esc(t("p2_transcript_confirm_desc"))}</p>
    <div class="course-list">${transcriptRows.map((r, i) => `
      <button class="opt ${r.picked ? "selected" : ""}" aria-pressed="${r.picked}" data-action="transcript-toggle" data-value="${i}">
        <span>${esc(r.raw)}${r.grade ? `<span class="opt-sub">${esc(r.grade)}</span>` : ""}</span>
        <span class="check" aria-hidden="true">✓</span></button>`).join("")}
    </div>
    <button class="btn-primary" data-action="transcript-apply">${esc(t("p2_transcript_apply"))}</button>`;
}
function screenTranscript() {
  const program = moduleProgram();
  if (!program) return null;
  return `<div class="wrap flow">${transcriptHtml()}
    <div class="flow-foot"><button class="btn-ghost" data-action="go" data-route="result">${esc(t("m1_back"))}</button></div></div>`;
}
function microVerdict() {
  const gpaMid = { "3.8+": 3.9, "3.5-3.8": 3.65, "3.2-3.5": 3.35, "3.2-": 3.0 }[state.micro.gpa];
  if (!state.micro.gpa || !state.micro.req || state.micro.req === "unknown") return "p2_micro_unknown";
  /* No school-level claim without a verified major and a published
     admitted GPA range to compare against. */
  if (!pendingTarget || !pendingTarget.verified) return "p2_micro_unknown";
  const admit = parseAdmitGpaRange(pendingTarget.schoolId);
  if (!admit) return "p2_micro_unknown";
  let pts = 0;
  if (gpaMid >= admit.lo) pts += 2; else if (gpaMid >= admit.lo - 0.3) pts += 1;
  if (state.micro.req === "all") pts += 2; else if (state.micro.req === "half") pts += 1;
  return pts >= 3 ? "p2_micro_strong" : pts >= 2 ? "p2_micro_mid" : "p2_micro_weak";
}
function screenMicro() {
  const target = pendingTarget;
  const chipRow = (action, options, current) => `<div class="status-chips" role="radiogroup">${options.map(([v, k]) =>
    `<button class="status-chip ${current === v ? "selected" : ""}" data-action="${action}" data-value="${v}">${esc(t(k))}</button>`).join("")}</div>`;
  const done = state.micro.gpa && state.micro.req && state.micro.term;
  return `<div class="wrap flow">
    <div class="flow-head"><h1 class="q-title">${esc(t("p2_micro_title"))}</h1>
    <p class="q-sub">${target ? esc(target.schoolName + (target.majorName ? " · " + target.majorName : "")) + " — " : ""}${esc(t("p2_micro_sub"))}</p></div>
    <h2 class="sub-q">${esc(t("p2_micro_gpa_q"))}</h2>
    ${chipRow("micro-gpa", [["3.8+", "3.8+"], ["3.5-3.8", "3.5–3.8"], ["3.2-3.5", "3.2–3.5"], ["3.2-", "3.2–"]], state.micro.gpa)}
    <h2 class="sub-q">${esc(t("p2_micro_req_q"))}</h2>
    ${chipRow("micro-req", [["all", "micro_req_all"], ["half", "micro_req_half"], ["few", "micro_req_few"], ["unknown", "micro_req_unknown"]], state.micro.req)}
    <h2 class="sub-q">${esc(t("p2_micro_term_q"))}</h2>
    ${chipRow("micro-term", [["2027-fall", "term_2027_fall"], ["2028-spring", "term_2028_spring"], ["2028-fall", "term_2028_fall"], ["later", "term_later"]], state.micro.term)}
    ${done ? `<div class="grade-card"><div class="grade-title">${esc(t("p2_micro_result_title"))}</div>
      <p>${esc(t(microVerdict()))}</p><p class="grade-not-prob">${esc(t("p2_micro_note"))}</p></div>
      <div class="flow-foot"><button class="btn-primary" data-action="micro-full">${esc(t("p2_micro_full"))}</button></div>`
    : `<div class="flow-foot"><button class="btn-primary" disabled aria-disabled="true">${esc(t("p2_micro_cta"))}</button></div>`}
  </div>`;
}
function shareCardHtml(program, ev) {
  const text = t("p2_share_text", { school: program.school.name, major: program.major.name, done: ev.counts.reqDone, total: ev.counts.reqTotal });
  return `<div class="section"><h2>${esc(t("p2_share_title"))}</h2>
    <p class="sec-sub">${esc(t("p2_share_desc"))}</p>
    <button class="opt ${state.shareOptIn ? "selected" : ""}" aria-pressed="${state.shareOptIn}" data-action="share-optin">
      <span>${esc(t("p2_share_optin"))}</span><span class="check" aria-hidden="true">✓</span></button>
    ${state.shareOptIn ? `<div class="share-card" id="shareCard"><b>${esc(program.school.name)}</b>
      <span>${esc(program.major.name)}</span>
      <span>${ev.counts.reqDone}/${ev.counts.reqTotal}</span>
      <small>TransferCheck</small></div>
      <div class="result-actions">
        <button class="btn-ghost" data-action="share-copy" data-text="${esc(text)}">${esc(t("p2_share_copy"))}</button>
        <button class="btn-ghost" data-action="share-download">${esc(t("p2_share_make"))}</button>
      </div><p class="sec-sub" id="shareDone" role="status"></p>` : ""}
  </div>`;
}
function downloadIcs(program) {
  const termDate = { "2027-fall": "20270801", "2028-spring": "20280101", "2028-fall": "20280801" }[state.targetTerm] || "20270801";
  const ics = ["BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//TransferCheck//EN", "BEGIN:VEVENT",
    "UID:" + Date.now() + "@transfercheck", "DTSTAMP:" + termDate + "T120000Z",
    "DTSTART:" + termDate + "T120000Z", "DTEND:" + termDate + "T130000Z",
    "SUMMARY:TransferCheck check-in: " + program.school.name + " " + program.major.name,
    "DESCRIPTION:Confirm official deadlines and requirements on the school page. This is not an official deadline.",
    "END:VEVENT", "END:VCALENDAR"].join("\r\n");
  const blob = new Blob([ics], { type: "text/calendar" });
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = "transfercheck-checkin.ics";
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 2000);
  track("calendar_download", { school_id: program.school.id, major_id: program.major.id });
}
function modulesSectionHtml(program, ev) {
  const contract = contractFor(program.school.id);
  const w = contract ? weightsFor(contract) : null;
  const card = (route, titleKey, descKey, doneFlag) => `
    <button class="action-card" data-action="go" data-route="${route}">
      <span class="action-text"><b>${esc(t(titleKey))}${doneFlag ? " ✓" : ""}</b><small>${esc(t(descKey))}</small></span>
      <span class="action-arrow" aria-hidden="true">›</span></button>`;
  return `<div class="section"><h2>${esc(t("p2_modules_title"))}</h2>
    <p class="sec-sub">${esc(t("p2_modules_sub"))}</p>
    ${state.moduleFeedback ? `<p class="module-feedback" role="status">${esc(state.moduleFeedback)}</p>` : ""}
    <div class="action-stack">
      ${card("m1", "m1_title", ev.upperSource === "suggested" ? "m1_suggested_desc" : "m1_desc", ev.counts.recTotal > 0 && ev.counts.recDone > 0)}
      ${card("m2", "p2_m2_title", "p2_m2_desc", state.modules.gradesDone)}
      ${w && w.ec > 0 ? card("m3", "p2_m3_title", "p2_m3_desc", state.modules.ecDone) : ""}
      ${w && w.essay > 0 ? card("m4", w.rec > 0 ? "p2_m4_title" : "p2_m4_title_essay", "p2_m4_desc", state.modules.essayDone) : ""}
      ${card("compare", "p2_compare_title", "p2_compare_desc", false)}
      ${card("transcript", "p2_transcript_title", "p2_transcript_desc", false)}
    </div></div>`;
}
/* ---------- what-if scenario screen ----------
   One clean entry button at the end of the result; inside, every toggle
   recalculates grade, position within the letter, and element judgments
   from the same evaluate() engine. Nothing here is saved. */
let wiState = null;
function wiReset(program) {
  wiState = { key: program.school.id + "|" + program.major.id,
    gpaDelta: 0, courses: new Set(), upper: new Set(), ec: false, essay: false };
  return wiState;
}
function wiEvaluate(program) {
  const wi = wiState && wiState.key === program.school.id + "|" + program.major.id ? wiState : wiReset(program);
  const base = gpaNumeric();
  const doneRaws = new Set([...wi.courses, ...wi.upper]);
  const modules = { ...state.modules };
  if (wi.ec) Object.assign(modules, { ecDone: true,
    ecCats: (modules.ecCats || []).filter((c) => c !== "none").length ? modules.ecCats : ["research"],
    ecDuration: "long", ecRole: modules.ecRole === "founder" ? "founder" : "leader",
    ecRelated: "yes", ecOutcome: "award" });
  if (wi.essay) Object.assign(modules, { essayDone: true, essayTopic: "yes",
    essayWhy: "yes", essayStatus: "revised", essayFeedback: "yes" });
  const evAfter = evaluate(program, {
    hypothetical: wi.gpaDelta > 0 && !!(pfGpaInfo() && pfGpaInfo().exact), doneRaws, modules,
    gpa: base === null ? null : Math.min(4, base + wi.gpaDelta),
    statusOf: (raw) => doneRaws.has(raw) ? "done" : courseStatusOf(raw)
  });
  /* What-if toggles are improvements only, so the readiness position must
     never move backwards when a previously unanswered element enters the
     calculation. Floor it at the current position. */
  const evNow = evaluate(program);
  if (evAfter.positionScore !== null && evNow.positionScore !== null &&
      evAfter.positionScore < evNow.positionScore) {
    evAfter.positionScore = evNow.positionScore;
    evAfter.position = evNow.position;
  }
  return evAfter;
}
function wiGradeLabel(ev) {
  if (!ev || !ev.grade) return "—";
  const letter = ev.gradeRange ? ev.gradeRange[0] + "~" + ev.gradeRange[1] : ev.grade;
  return ev.position ? letter + " · " + t("pos_" + ev.position) : letter;
}
function screenWhatif() {
  const program = moduleProgram();
  if (!program) return null;
  const evNow = evaluate(program);
  if (!evNow.canGrade) return null;
  const wi = wiState && wiState.key === program.school.id + "|" + program.major.id ? wiState : wiReset(program);
  const evAfter = wiEvaluate(program);
  const changed = wi.gpaDelta > 0 || wi.courses.size || wi.upper.size || wi.ec || wi.essay;
  const base = gpaNumeric();
  const chip = (action, value, label, selected, raw) =>
    `<button class="status-chip ${selected ? "selected" : ""}" aria-pressed="${!!selected}" data-action="${action}" data-value="${esc(value)}"${raw ? ` data-raw="${esc(encodeURIComponent(raw))}"` : ""}>${esc(label)}</button>`;
  const strengthChip = (strength) => {
    const key = { strong: "comp_strong", ok: "comp_ok", weak: "comp_weak", critical: "comp_weak", unknown: "comp_unknown" }[strength] || "comp_unknown";
    const cls = strength === "strong" || strength === "ok" ? "ok" : strength === "unknown" ? "rec" : "miss";
    return `<span class="c-state ${cls}">${esc(t(key))}</span>`;
  };
  const elements = [["comp_gpa", "gpa"], ["sec_required", "required"], ["comp_upper", "upper"],
    ["comp_ec", "ec"], ["comp_essay", "essay"]].map(([labelKey, k]) => ({
      labelKey, before: evNow.strengths[k], after: evAfter.strengths[k],
      ptsBefore: evNow.elementPoints[k], ptsAfter: evAfter.elementPoints[k] }));
  const upperList = program.recommendedCourses.length ? program.recommendedCourses : (evNow.upperSuggested || []);
  const upperMissing = upperList.filter((raw) => {
    const st = labAdjustedStatus(raw, courseStatusOf(raw));
    return st !== "done" && st !== "planned";
  });
  const w = evNow.weights;
  return `<div class="wrap flow">
    <div class="flow-head"><h1 class="q-title">${esc(t("wi_title"))}</h1>
      <p class="q-sub">${esc(program.school.name)} · ${esc(program.major.name)} — ${esc(t("wi_sub"))}</p></div>
    ${evNow.english && (evNow.english.incomplete || evNow.english.status === "fail") ? `<div class="eng-banner ${evNow.english.status === "fail" ? "fail" : "warn"}" role="alert">
      <div class="eng-banner-title">${esc(t("wi_eng_title"))}</div>
      <p>${esc(t(evNow.english.reasonKey, evNow.english.vars || {}))}</p>
      <p>${esc(t("wi_eng_body"))}</p>
      ${evNow.english.nextKey ? `<p>${esc(t(evNow.english.nextKey))}</p>` : ""}
    </div>` : ""}
    <div class="wi-result" role="status">
      <div class="wi-grade-row">
        <div class="wi-grade"><span>${esc(t("wi_now"))}</span><b>${esc(wiGradeLabel(evNow))}</b></div>
        <div class="wi-arrow" aria-hidden="true">→</div>
        <div class="wi-grade after"><span>${esc(t("wi_after"))}</span><b>${esc(wiGradeLabel(evAfter))}</b></div>
      </div>
      ${changed && evNow.grade === evAfter.grade && wiGradeLabel(evNow) !== wiGradeLabel(evAfter)
        ? `<p class="sec-sub">${esc(t("wi_same_grade"))}</p>` : ""}
      <h2 class="sub-q">${esc(t("wi_elements_title"))}</h2>
      <div class="course-list">${elements.map((el) => `
        <div class="course comp-row"><div class="course-top"><span class="c-name">${esc(t(el.labelKey))}</span>
        <span class="wi-el">${strengthChip(el.before)}<span aria-hidden="true">→</span>${strengthChip(el.after)}</span></div>
        ${el.ptsBefore !== null || el.ptsAfter !== null ? `<div class="wi-bar" aria-hidden="true">
          <i class="wi-bar-before" style="width:${Math.round((el.ptsBefore || 0) * 100)}%"></i>
          <i class="wi-bar-after" style="width:${Math.round((el.ptsAfter || 0) * 100)}%"></i></div>` : ""}
        </div>`).join("")}
      </div>
      ${changed ? `<ul class="grade-reasons">${evAfter.reasons.map((r) => `<li>${esc(t(r.key, r.vars))}</li>`).join("")}</ul>` : ""}
      <p class="grade-not-prob">${esc(t("wi_disclaimer"))} ${esc(t("grade_not_prob"))}</p>
    </div>
    ${base !== null ? `<div class="section"><h2>${esc(t("wi_gpa_q"))}</h2>
      <div class="status-chips">${[0, 0.05, 0.1, 0.2].map((d) => {
        const info = pfGpaInfo();
        const label = d === 0 ? (info ? info.label : base.toFixed(2))
          : info && info.exact ? "+" + d.toFixed(2) + " → " + Math.min(4, base + d).toFixed(2)
          : info ? "+" + d.toFixed(2) + " → " + Math.min(4, info.lo + d).toFixed(2) + "–" + Math.min(4, info.hi + d).toFixed(2)
          : "+" + d.toFixed(2);
        return chip("wi-gpa", String(d), label, wi.gpaDelta === d);
      }).join("")}
      </div></div>` : ""}
    ${evNow.missingRaws.length ? `<div class="section"><h2>${esc(t("wi_courses_q"))}</h2>
      <p class="sec-sub">${esc(t("wi_courses_sub"))}</p>
      <div class="status-chips">${evNow.missingRaws.map((raw) =>
        chip("wi-course", "", raw, wi.courses.has(raw), raw)).join("")}
      </div></div>` : ""}
    ${upperMissing.length ? `<div class="section"><h2>${esc(t("wi_upper_q"))}</h2>
      <p class="sec-sub">${esc(t(evNow.upperSource === "suggested" ? "wi_upper_suggested_sub" : "wi_upper_official_sub"))}</p>
      <div class="status-chips">${upperMissing.map((raw) =>
        chip("wi-upper", "", raw, wi.upper.has(raw), raw)).join("")}
      </div></div>` : ""}
    ${w && w.ec > 0 ? `<div class="section"><h2>${esc(t("wi_ec_q"))}</h2>
      ${evNow.strengths.ec === "strong" ? `<p class="sec-sub">${esc(t("wi_already_strong"))}</p>`
        : `<div class="status-chips">${chip("wi-ec", "", t("wi_ec_assume"), wi.ec)}</div>
           <p class="sec-sub">${esc(t("wi_ec_assume_desc"))}${ecGuideFor(program) ? " " + esc(ecGuideFor(program)) : ""}</p>`}
    </div>` : ""}
    ${w && w.essay > 0 ? `<div class="section"><h2>${esc(t("wi_essay_q"))}</h2>
      ${evNow.strengths.essay === "strong" ? `<p class="sec-sub">${esc(t("wi_already_strong"))}</p>`
        : `<div class="status-chips">${chip("wi-essay", "", t("wi_essay_assume"), wi.essay)}</div>
           <p class="sec-sub">${esc(t("wi_essay_assume_desc"))}</p>`}
    </div>` : ""}
    <div class="flow-foot wi-foot">
      <button class="btn-ghost" data-action="wi-reset">${esc(t("wi_reset"))}</button>
      <button class="btn-primary" data-action="go" data-route="result">${esc(t("wi_back"))}</button>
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
/* ---------- profile-first entry + portfolio (2026-12-27) ---------- */
const MAJOR_CATS = ["cs", "data", "eng", "math", "biz", "bio", "psych", "hum"];
const CAT_PATTERNS = {
  cs: [/^computer science$/i, /computer science/i, /software engineering/i, /informatics/i, /information$/i],
  data: [/^data science$/i, /^statistics$/i, /data science/i, /statistics/i],
  eng: [/mechanical engineering/i, /electrical.*engineering/i, /computer engineering/i, /civil engineering/i, /chemical.*engineering/i, /aerospace/i, /bioengineering|biomedical/i, /industrial.*engineering/i, /materials science/i, /environmental engineering/i, /systems engineering/i, /engineering/i],
  math: [/^mathematics$/i, /applied mathematics/i, /^physics$/i, /engineering math/i, /mathematics/i, /physics/i],
  biz: [/business administration/i, /business economics/i, /^economics$/i, /business/i, /economics/i],
  bio: [/^biology$/i, /^chemistry$/i, /biochemistry/i, /molecular/i, /integrative biology/i, /neuroscience/i, /biology/i, /chemistry/i],
  psych: [/^psychology$/i, /psychology/i],
  hum: [/political science/i, /sociology/i, /^history$/i, /^english$/i, /philosophy/i, /communication/i, /media studies/i]
};
const VERIFIED_SCHOOL_IDS = ["ucla", "uc-berkeley-362f972e", "uc-san-diego-bc540bcb", "uc-irvine-a176fec7",
  "georgia-tech-776cb90e", "university-of-michigan-cc40378b", "university-of-washington-2fde0bf4",
  "university-of-virginia-uva-d1b41986"];
/* Region by campus location, used only to order cards (preferred region
   first) — never to hide schools or change grades. East = Northeast and
   Mid-Atlantic, matching the existing UVA classification. */
const SCHOOL_REGION = { "ucla": "west", "uc-berkeley-362f972e": "west", "uc-san-diego-bc540bcb": "west",
  "uc-irvine-a176fec7": "west", "university-of-washington-2fde0bf4": "west",
  "university-of-michigan-cc40378b": "midwest", "georgia-tech-776cb90e": "south",
  "university-of-virginia-uva-d1b41986": "east",
  "columbia-university-fafc3474": "east", "ohio-state-university-58aaadd5": "midwest",
  "uiuc-766d754c": "midwest", "new-york-university-4665a194": "east",
  "texas-a-m-6e734225": "south", "cornell-university-30aa90f4": "east",
  "uw-madison-951baa16": "midwest", "university-of-texas-at-austin-ed8d09cf": "south",
  "purdue-39671bc6": "midwest", "penn-state-f1c5c43f": "east",
  "virginia-tech-d6de387d": "east", "washington-university-in-st-louis-washu-e309faa1": "midwest",
  "unc-chapel-hill-d480815f": "south", "mit-7abc1a23": "east",
  "stanford-university-269fc60a": "west", "yale-university-af30ac76": "east",
  "harvard-university-cdd16461": "east", "northwestern-university-4a946cb3": "midwest",
  "university-of-chicago-f7a9cb32": "midwest", "university-of-notre-dame-e9fb210a": "midwest",
  "vanderbilt-university-b8a7c293": "south", "university-of-florida-9e7ab214": "south",
  "carnegie-mellon-university-3ce86f57": "east", "johns-hopkins-university-6f689cc1": "east",
  "california-institute-of-technology-80ddec2a": "west", "duke-university-296f426b": "south",
  "rice-university-b1fd17d1": "south", "stevens-institute-of-technology-81d6689e": "east",
  "worcester-polytechnic-institute-169dc5bf": "east", "rensselaer-polytechnic-institute-837c9cb0": "east",
  "michigan-state-university-f9a5c361": "midwest", "boston-college-76a3e937": "east",
  "university-of-rochester-87b71d5f": "east", "university-of-maryland-college-park-umd-6f986a9a": "east",
  "university-of-minnesota-twin-cities-0222c69b": "midwest", "rutgers-university-fb5dfe1c": "east",
  "university-of-colorado-boulder-c326b5a0": "west", "usc-university-of-southern-california-608be272": "west",
  "northeastern-university-56c02dd8": "east", "boston-university-d78d362e": "east",
  "cal-poly-san-luis-obispo-060450c5": "west", "arizona-state-university-4e79aa20": "west",
  "stony-brook-university-6ae372f8": "east", "university-of-georgia-9fd24e81": "south",
  "university-at-buffalo-3cd4e2a8": "east", "north-carolina-state-university-1b2c3d4e": "south",
  "university-of-pittsburgh-4e7a892b": "east", "university-of-utah-1b3c5d7e": "west",
  "drexel-university-5a6b7c8d": "east", "iowa-state-university-7a8b9c0d": "midwest",
  "uc-davis": "west", "uc-santa-barbara": "west", "uc-santa-cruz": "west",
  "uc-riverside": "west", "uc-merced": "west" };
let pfWhatIf = 0; /* hypothetical GPA offset, not saved */
let pfStep = 1; /* profile step 1..3, not saved */
let exploreFilter = { verified: "all", cat: "all", sort: "ranking" };
let exploreMajorFilter = "all";

function majorForCategory(school, cat, verifiedOnly) {
  const pats = CAT_PATTERNS[cat] || [];
  const majors = visibleMajors(school).filter((m) => !verifiedOnly || isVerifiedMajor(m.id));
  let best = null, bestScore = Infinity;
  for (const m of majors) {
    if ((cat === "math" || cat === "data") && /engineering/i.test(m.name)) continue;
    const pi = pats.findIndex((pat) => pat.test(m.name));
    if (pi < 0) continue;
    const score = pi * 1000 + m.name.length;
    if (score < bestScore) { bestScore = score; best = m; }
  }
  return best;
}
function majorCatScore(majorName, cat) {
  const pats = CAT_PATTERNS[cat] || [];
  const pi = pats.findIndex((pat) => pat.test(majorName));
  return pi < 0 ? 999 : pi;
}
function pfGroupOf(ev, gpa) {
  if (gpa === null) return "unknown";
  if (ev.admit) {
    if (gpa > ev.admit.hi) return "stable";
    if (gpa >= ev.admit.lo) return "match";
    return "reach";
  }
  if (ev.gateGpa !== null && ev.gateGpa !== undefined) {
    return gpa >= ev.gateGpa ? "minpass" : "reach";
  }
  return "unknown";
}
function pfGpaInfo() {
  if (state.gpaExact !== null && state.gpaExact !== undefined && state.gpaExact !== "") {
    const v = parseFloat(state.gpaExact);
    if (!isNaN(v)) return { lo: v, hi: v, exact: true, label: v.toFixed(2) };
  }
  const ranges = { "3.8+": [3.8, 4.0], "3.5-3.8": [3.5, 3.8], "3.2-3.5": [3.2, 3.5], "3.2-": [0, 3.2] };
  const r = ranges[state.gpa];
  if (!r) return null;
  return { lo: r[0], hi: r[1], exact: false, label: gpaLabel(state.gpa) };
}
function pfReasonKey(ev, gpa) {
  if (gpa === null) return "pf_reason_unknown";
  if (ev.admit) return gpa > ev.admit.hi ? "pf_reason_above" : gpa >= ev.admit.lo ? "pf_reason_in" : "pf_reason_below";
  if (ev.gateGpa !== null && ev.gateGpa !== undefined) return gpa >= ev.gateGpa ? "pf_reason_min_ok" : "pf_reason_min_below";
  return "pf_reason_unknown";
}
function pfReasonKeyRange(ev, info) {
  if (!info || info.exact) return pfReasonKey(ev, info ? Math.min(4, info.lo + pfWhatIf) : null);
  const lo = info.lo + pfWhatIf, hi = Math.min(4, info.hi + pfWhatIf);
  if (ev.admit) {
    if (lo > ev.admit.hi) return "pf_reason_above";
    if (hi < ev.admit.lo) return "pf_reason_below";
    if (lo >= ev.admit.lo && hi <= ev.admit.hi) return "pf_reason_in";
    return "pf_reason_span";
  }
  if (ev.gateGpa !== null && ev.gateGpa !== undefined) {
    if (lo >= ev.gateGpa) return "pf_reason_min_ok";
    if (hi < ev.gateGpa) return "pf_reason_min_below";
    return "pf_reason_span_min";
  }
  return "pf_reason_unknown";
}
function pfRiskHtml(p, ev) {
  const w = ev.weights;
  let key, vars = {};
  if (ev.english && ev.english.status === "fail") key = "risk_eng_fail";
  else if (ev.english && ev.english.incomplete) key = "risk_eng_incomplete";
  else if (ev.counts.reqMissing > 0) { key = "pf_risk_missing"; vars = { n: ev.counts.reqMissing }; }
  else if (ev.contract && ev.contract.priority_rules && ev.contract.priority_rules.selective_screening) key = "pf_risk_selective";
  else if (w && (w.essay + w.ec) >= 20 && !state.modules.ecDone) key = "pf_risk_essay";
  else key = "pf_risk_courses";
  return esc(t(key, vars));
}
function screenProfile() {
  const fromOpts = [["cc", "from_cc"], ["4yr", "from_4yr"], ["kr", "from_kr"], ["other", "from_other"]];
  const terms = [["2027-fall", "term_2027_fall"], ["2028-spring", "term_2028_spring"], ["2028-fall", "term_2028_fall"], ["later", "term_later"]];
  const resOpts = [["in", "pf_res_in"], ["out", "pf_res_out"], ["intl", "res_intl"], ["unknown", "res_unknown"]];
  const group = (titleKey, action, opts, current) => `
    <h2 class="sub-q">${esc(t(titleKey))}</h2>
    <div class="options${action === "select-apply-count" ? " pf-count-options" : ""}" role="radiogroup" aria-label="${esc(t(titleKey))}">
      ${opts.map(([v, k]) => optBtn(action, v, k === "pf_apply_count_unit" ? t(k, { n: v }) : t(k), current === v)).join("")}
    </div>`;
  const step = Math.min(3, Math.max(1, pfStep || 1));
  const titles = { 1: ["pf_step1_title", "pf_step1_sub"], 2: ["pf_step2_title", "pf_step2_sub"], 3: ["pf_step3_title", "pf_step3_sub"] };
  let body = "";
  if (step === 1) {
    body = group("pf_from_q", "select-from", fromOpts, state.from)
      + group("pf_major_q", "select-major-cat", MAJOR_CATS.map((c) => [c, "cat_" + c]), state.majorCat);
  } else if (step === 2) {
    body = `<label class="form-label" for="gpaExact">${esc(t("p1_gpa_exact_q"))}</label>
    <input id="gpaExact" type="number" inputmode="decimal" step="0.01" min="0" max="4" value="${esc(state.gpaExact || "")}" placeholder="${esc(t("p1_gpa_exact_ph"))}">
    <h2 class="sub-q">${esc(t("p1_gpa_or_range"))}</h2>
    <div class="options" role="radiogroup" aria-label="${esc(t("q4_title"))}">
      ${GPA_OPTIONS.filter((v) => v !== "none").map((v) => optBtn("select-gpa", v, gpaLabel(v), state.gpa === v)).join("")}
    </div>`;
  } else {
    body = `<label class="form-label" for="credits">${esc(t("pf_credits_optional"))}</label>
    <input id="credits" type="number" inputmode="numeric" min="0" max="200" value="${esc(state.credits || "")}" placeholder="${esc(t("p1_credits_ph"))}">
    <label class="form-label" for="recentGpa">${esc(t("pf_recent_gpa_q"))}</label>
    <input id="recentGpa" type="number" inputmode="decimal" step="0.01" min="0" max="4" value="${esc(state.recentGpa || "")}" placeholder="${esc(t("p1_gpa_exact_ph"))}">
    ${group("pf_apib_q", "select-apib", [["none", "apib_none"], ["some", "apib_some"], ["unknown", "apib_unknown"]], state.apIb)}
    ${group("pf_term_q", "select-term", terms, state.targetTerm)}
    ${group("pf_region_q", "select-region", [["any", "region_any"], ["west", "region_west"], ["midwest", "region_midwest"], ["south", "region_south"], ["east", "region_east"]], state.region)}
    ${group("pf_budget_q", "select-budget", [["lt30", "budget_lt30"], ["30-50", "budget_30_50"], ["50plus", "budget_50plus"], ["unknown", "budget_unknown"]], state.budget)}
    ${group("pf_apply_count_q", "select-apply-count", [3, 5, 7, 9, 12].map((n) => [String(n), "pf_apply_count_unit"]), state.applyCount ? String(state.applyCount) : null)}
    ${group("pf_residency_q", "select-residency", resOpts, state.residency)}
    ${state.from === "cc" || state.from === "4yr" ? `<label class="form-label" for="originStateSel">${esc(t("p1_origin_state"))}</label>
    <select id="originStateSel" class="state-select" aria-label="${esc(t("p1_origin_state"))}">
      <option value="" ${!state.originState ? "selected" : ""}>${esc(t("state_select_ph"))}</option>
      ${US_STATES.map(([v, name]) => `<option value="${v}" ${state.originState === v ? "selected" : ""}>${esc(name)} (${v.toUpperCase()})</option>`).join("")}
    </select>` : ""}`;
  }
  const foot = step < 3
    ? `<div class="flow-foot">
        <div class="flow-error" id="flowError" role="alert"></div>
        ${step > 1 ? `<button class="btn-ghost" data-action="pf-step-back">${esc(t("pf_step_back"))}</button>` : ""}
        <button class="btn-primary" data-action="pf-step-next">${esc(t("pf_step_next"))}</button>
      </div>`
    : `<div class="flow-foot">
        <div class="flow-error" id="flowError" role="alert"></div>
        <button class="btn-ghost" data-action="pf-step-back">${esc(t("pf_step_back"))}</button>
        <button class="btn-primary" data-action="next" data-route="portfolio">${esc(t("pf_cta"))}</button>
        <button class="btn-ghost" data-action="pf-skip-optional">${esc(t("pf_skip_result"))}</button>
      </div>`;
  return `<div class="wrap flow">
    ${flowHead(step, 3, "chapter_situation", esc(t(titles[step][0])), esc(t(titles[step][1])), "home", step > 1 ? "pf-step-back" : null)}
    ${body}
    ${foot}
  </div>`;
}
function pfCardHtml(row) {
  const { p, ev, group } = row;
  const gpa = row.gpa;
  const info = row.gpaInfo;
  const mineLabel = gpa === null ? "-" : gpa.toFixed(2);
  const gpaLine = ev.admit
    ? (pfWhatIf > 0
      ? (info && !info.exact
        ? t("pf_card_gpa_assumed_range", { mine: info.label, delta: pfWhatIf.toFixed(1), range: ev.admit.label })
        : t("pf_card_gpa_assumed", { mine: mineLabel, range: ev.admit.label }))
      : (info && !info.exact
        ? t("pf_card_gpa_range_span", { mine: info.label, range: ev.admit.label })
        : t("pf_card_gpa_range", { mine: mineLabel, range: ev.admit.label })))
    : (ev.gateGpa !== null && ev.gateGpa !== undefined
      ? t("pf_card_gpa_min", { min: ev.gateGpa })
      : (ev.contract && ev.contract.residency_policy && ev.contract.residency_policy.gate_gpa_resident !== undefined
        ? t("pf_card_gpa_residency")
        : t("pf_card_gpa_none")));
  const answered = ev.counts.reqDone + ev.counts.reqMissing + ev.counts.reqPlanned;
  const allAnswered = answered >= ev.counts.reqTotal && ev.counts.reqTotal > 0;
  const gradeLine = allAnswered && ev.grade && info && info.exact
    ? t(pfWhatIf > 0 ? "pf_grade_now_assumed" : "pf_grade_now", { grade: ev.gradeRange ? ev.gradeRange[0] + "~" + ev.gradeRange[1] : ev.grade })
    : allAnswered
      ? t(info && !info.exact ? "pf_grade_need_exact" : "pf_grade_need_more")
      : answered > 0
        ? t(info && !info.exact ? "pf_grade_partial_range" : "pf_grade_partial", { answered, total: ev.counts.reqTotal })
        : t(info && !info.exact ? "pf_grade_after_range" : "pf_grade_after");
  return `<div class="course pf-card">
    <div class="course-top"><span class="c-name">${esc(p.school.name)}</span>
      <span class="badge ${group === "stable" || group === "match" || group === "minpass" ? "ok" : "warn"}">${esc(t("pf_group_" + group))}</span></div>
    <p class="sec-sub"><b>${esc(p.major.name)}</b> ${badgeHtml(true)} · ${esc(t("pf_card_req", { n: ev.counts.reqTotal }))}</p>
    <p class="sec-sub">${esc(gpaLine)}</p>
    ${ev.admit && gpa !== null ? `<div class="pf-gpa-bar" aria-hidden="true"><i class="pf-gpa-range" style="left:${Math.round(ev.admit.lo / 4 * 100)}%;width:${Math.max(2, Math.round((ev.admit.hi - ev.admit.lo) / 4 * 100))}%"></i>${info && !info.exact
      ? `<i class="pf-gpa-span" style="left:${Math.round(Math.min(4, info.lo + pfWhatIf) / 4 * 100)}%;width:${Math.max(2, Math.round((Math.min(4, info.hi + pfWhatIf) - Math.min(4, info.lo + pfWhatIf)) / 4 * 100))}%"></i>`
      : `<i class="pf-gpa-dot" style="left:${Math.min(100, Math.round(gpa / 4 * 100))}%"></i>`}</div>` : ""}
    ${state.from === "cc" && state.originState === "ca" && ev.contract && ev.contract.priority_rules && ev.contract.priority_rules.ccc_priority ? `<p class="sec-sub">${esc(t("pf_ccc_note"))}</p>` : ""}
    ${state.from === "kr" ? `<p class="sec-sub">${esc(t("pf_kr_note"))}</p>` : ""}
    ${ev.contract && ev.contract.weight_profile === "uc" && state.credits && parseFloat(state.credits) < 60 ? `<p class="sec-sub">${esc(t("pf_credits_note", { n: state.credits }))}</p>` : ""}
    <p class="sec-sub">${esc(t(pfReasonKeyRange(ev, info)))}</p>
    <p class="sec-sub">${pfRiskHtml(p, ev)}</p>
    <p class="sec-sub"><b>${esc(gradeLine)}</b>${p.verifiedDate ? " · " + esc(t("pf_verified_on", { date: p.verifiedDate })) : ""}${p.source ? ` · <a href="${esc(p.source)}" target="_blank" rel="noopener">${esc(t("official_source"))}</a>` : ""}</p>
    <button class="btn-ghost pf-card-cta" data-action="pf-pick" data-source="card" data-school="${esc(p.school.id)}" data-major="${esc(p.major.id)}">${esc(t("pf_check_courses"))}</button>
  </div>`;
}
function pfShareText() {
  const lines = [t("pf_title2"), t("pf_sub2")];
  if (pfWhatIf > 0) lines.push(t("pf_whatif_note"));
  document.querySelectorAll(".pf-card").forEach((card) => {
    const clone = card.cloneNode(true);
    clone.querySelectorAll("button").forEach((b) => b.remove());
    lines.push(clone.innerText.replace(/\n+/g, " · "));
  });
  lines.push(t("pf_share_footer"));
  lines.push("https://transfercheck.vercel.app/");
  return lines.join("\n");
}
const PF_APPLY_COUNTS = [3, 5, 7, 9, 12];
function pfPlanMix(n) {
  const mixes = { 3: [1, 1, 1], 5: [2, 2, 1], 7: [2, 3, 2], 9: [3, 3, 3], 12: [4, 4, 4] };
  const m = mixes[n] || [Math.round(n * 0.3), Math.ceil(n * 0.4), 0];
  if (!mixes[n]) m[2] = Math.max(0, n - m[0] - m[1]);
  return { reach: m[0], match: m[1], stable: m[2] };
}
function pfPlanHtml(rows) {
  const selector = `<div class="options pf-count-options" role="radiogroup" aria-label="${esc(t("pf_apply_count_q"))}">
    ${PF_APPLY_COUNTS.map((n) => `<button class="opt ${state.applyCount === n ? "selected" : ""}" role="radio" aria-checked="${state.applyCount === n}" data-action="select-apply-count" data-value="${n}">${esc(t("pf_apply_count_unit", { n }))}<span class="check" aria-hidden="true">✓</span></button>`).join("")}
  </div>`;
  if (!state.applyCount) {
    return `<div class="section pf-plan"><h2>${esc(t("pf_apply_count_q"))}</h2>
      <p class="sec-sub">${esc(t("pf_plan_ask"))}</p>${selector}</div>`;
  }
  const n = state.applyCount, mix = pfPlanMix(n);
  const byRank = (a, b) => (schoolRank(a.p.school) || 10000) - (schoolRank(b.p.school) || 10000) || a.p.school.name.localeCompare(b.p.school.name);
  const regionFirst = (cmp) => (a, b) => {
    const ra = state.region && state.region !== "any" && SCHOOL_REGION[a.p.school.id] === state.region ? 0 : 1;
    const rb = state.region && state.region !== "any" && SCHOOL_REGION[b.p.school.id] === state.region ? 0 : 1;
    return (ra - rb) || cmp(a, b);
  };
  const pools = {
    /* Safety picks start from the less selective end of the stable group. */
    stable: rows.filter((r) => r.group === "stable").sort(regionFirst((a, b) => byRank(b, a))),
    match: rows.filter((r) => r.group === "match" || r.group === "minpass").sort(regionFirst(byRank)),
    reach: rows.filter((r) => r.group === "reach").sort(regionFirst(byRank))
  };
  const picks = [], used = new Set();
  const take = (group, quota) => {
    for (const row of pools[group]) {
      if (picks.filter((x) => x.planGroup === group).length >= quota) break;
      if (used.has(row.p.school.id)) continue;
      used.add(row.p.school.id); picks.push({ ...row, planGroup: group });
    }
  };
  take("match", mix.match); take("stable", mix.stable); take("reach", mix.reach);
  /* Fill any shortfall from remaining judged rows, match first. */
  for (const group of ["match", "stable", "reach"]) {
    for (const row of pools[group]) {
      if (picks.length >= n) break;
      if (used.has(row.p.school.id)) continue;
      used.add(row.p.school.id); picks.push({ ...row, planGroup: group });
    }
  }
  const order = { reach: 0, match: 1, stable: 2 };
  picks.sort((a, b) => order[a.planGroup] - order[b.planGroup] || byRank(a, b));
  return `<div class="section pf-plan">
    <h2>${esc(t("pf_plan_title", { n }))}</h2>
    ${selector}
    <p class="sec-sub"><b>${esc(t("pf_plan_mix", mix))}</b> · ${esc(t("pf_plan_actual", { picked: picks.length, n }))}${pfWhatIf > 0 ? esc(t("pf_assumed_suffix")) : ""}</p>
    <p class="sec-sub">${esc(t("pf_plan_reason"))}</p>
    ${picks.length < n || ["reach", "match", "stable"].some((g) => picks.filter((x) => x.planGroup === g).length < mix[g]) ? `<p class="sec-sub">${esc(t("pf_plan_shortage"))}</p>` : ""}
    <div class="course-list">${picks.map((row) => `<div class="course pf-plan-pick">
      <div class="course-top"><span class="c-name">${esc(row.p.school.name)}</span>
        <span class="badge ${row.group === "reach" ? "warn" : "ok"}">${esc(t("pf_group_" + row.group))}</span></div>
      <p class="sec-sub">${esc(schoolRankLabel(row.p.school))} · ${esc(row.p.major.name)}</p>
      <p class="sec-sub"><b>${esc(t("pf_plan_pick_reason"))}:</b> ${esc(t(pfReasonKeyRange(row.ev, row.gpaInfo)))} ${pfRiskHtml(row.p, row.ev)}</p>
      <button class="btn-ghost pf-card-cta" data-action="pf-pick" data-source="plan" data-school="${esc(row.p.school.id)}" data-major="${esc(row.p.major.id)}">${esc(t("pf_check_courses"))}</button>
    </div>`).join("")}</div>
  </div>`;
}
function screenPortfolio() {
  const cat = state.majorCat;
  const gpaInfo = pfGpaInfo();
  const baseGpa = gpaInfo ? gpaInfo.lo : null; /* range input groups by its low end: never overstate */
  const gpa = baseGpa === null ? null : Math.min(4, baseGpa + pfWhatIf);
  const rows = [];
  for (const sid of VERIFIED_SCHOOL_IDS) {
    const school = schoolById(sid);
    if (!school) continue;
    const major = majorForCategory(school, cat, true);
    if (!major) continue;
    const p = resolveProgram(sid, major.id);
    if (!p || !p.verified || !p.hasData) continue;
    const ev = evaluate(p, { gpa });
    let group = pfGroupOf(ev, gpa);
    if (gpaInfo && !gpaInfo.exact && gpaInfo.lo === 0) {
      const hiShifted = gpaInfo.hi + pfWhatIf;
      group = (ev.admit && hiShifted < ev.admit.lo) ||
        (!ev.admit && ev.gateGpa !== null && ev.gateGpa !== undefined && hiShifted < ev.gateGpa)
        ? "reach" : "unknown";
    }
    rows.push({ p, ev, gpa, gpaInfo, group, region: SCHOOL_REGION[sid] || null });
  }
  if (state.region && state.region !== "any") {
    rows.sort((a, b) => (a.region === state.region ? 0 : 1) - (b.region === state.region ? 0 : 1));
  }
  const groups = ["stable", "match", "minpass", "reach", "unknown"];
  const grouped = groups.map((g) => ({ g, rows: rows.filter((r) => r.group === g) })).filter((x) => x.rows.length);
  const judged = rows.filter((r) => r.group !== "unknown");
  const allReach = judged.length > 0 && judged.every((r) => r.group === "reach");
  const noStable = rows.length > 0 && !rows.some((r) => r.group === "stable") && !allReach;
  const missingVerified = VERIFIED_SCHOOL_IDS
    .map((sid) => schoolById(sid))
    .filter((school) => school && !rows.some((r) => r.p.school.id === school.id));
  const unverifiedAll = [];
  for (const school of schools()) {
    if (VERIFIED_SCHOOL_IDS.includes(school.id)) continue;
    const major = majorForCategory(school, cat, false);
    if (major && !isVerifiedMajor(major.id)) unverifiedAll.push({ school, major });
  }
  /* Relevance order, not name order and not a ranking: preferred region
     first, then how exactly the major name matches the chosen area
     (exact "Computer Science" before looser matches), then name. */
  unverifiedAll.sort((a, b) => {
    const regionRank = (x) => (state.region && state.region !== "any" && SCHOOL_REGION[x.school.id] === state.region ? 0 : 1);
    return (regionRank(a) - regionRank(b)) ||
      (majorCatScore(a.major.name, cat) - majorCatScore(b.major.name, cat)) ||
      (a.major.name.length - b.major.name.length) ||
      a.school.name.localeCompare(b.school.name);
  });
  const unverified = unverifiedAll.slice(0, 6);
  /* Compression: summary + single next action + first group stay open;
     everything after that starts folded so the result fits a phone
     screen without hiding any content behind navigation. */
  const fold = (title, body, open) => `<details class="section pf-fold"${open ? " open" : ""}>
      <summary>${esc(title)}</summary>${body}</details>`;
  return `<div class="wrap">
    <div class="flow-head"><h1 class="q-title">${esc(t("pf_title2"))}</h1>
      <p class="q-sub">${esc(t("pf_sub2"))}</p></div>
    <div class="section">
      <p class="sec-sub"><b>${esc(t("pf_summary", {
        match: rows.filter((r) => r.group === "match").length,
        reach: rows.filter((r) => r.group === "reach").length,
        stable: rows.filter((r) => r.group === "stable").length,
        minpass: rows.filter((r) => r.group === "minpass").length,
        unknown: rows.filter((r) => r.group === "unknown").length }) + (pfWhatIf > 0 ? t("pf_assumed_suffix") : ""))}</b></p>
      ${!rows.some((r) => r.group === "stable") ? `<p class="sec-sub">${esc(t("pf_no_stable_reason", verifiedCounts()))}</p>` : ""}
      ${rows.length ? (() => {
        const pick = rows.find((r) => r.group === "stable") || rows.find((r) => r.group === "match") ||
          rows.find((r) => r.group === "minpass") || rows[0];
        return `<div class="next-action-card">
          <b>${esc(t("pf_next_action_title"))}</b>
          <button class="btn-primary" data-action="pf-pick" data-source="next-action" data-school="${esc(pick.p.school.id)}" data-major="${esc(pick.p.major.id)}">${esc(t("pf_next_action_cta", { school: pick.p.school.name }))}</button>
          <p class="sec-sub">${esc(t("pf_next_action_desc"))}</p>
        </div>`;
      })() : ""}
    </div>
    ${pfPlanHtml(rows)}
    ${fold(t("pf_whatif_title"), `
      <div class="options" role="radiogroup" aria-label="${esc(t("pf_whatif_title"))}">
        ${[[0, "pf_whatif_now"], [0.1, "pf_whatif_p1"], [0.2, "pf_whatif_p2"]].map(([v, k]) =>
          `<button class="opt ${pfWhatIf === v ? "selected" : ""}" role="radio" aria-checked="${pfWhatIf === v}" data-action="pf-whatif" data-value="${v}">${esc(t(k))}<span class="check" aria-hidden="true">✓</span></button>`).join("")}
      </div>
      <p class="sec-sub">${esc(t(gpaInfo && !gpaInfo.exact ? "pf_whatif_note_range" : "pf_whatif_note"))}</p>
      ${state.credits && gpaInfo ? `<p class="sec-sub">${esc(t("wi_realism", { credits: state.credits, max: Math.max(0, (4 - (gpaInfo.exact ? gpaInfo.lo : gpaInfo.hi)) * 30 / ((parseFloat(state.credits) || 60) + 30)).toFixed(2) }))}</p>` : ""}
    `, pfWhatIf > 0)}
    ${allReach ? `<div class="verify-card warn"><p>${esc(t(gpaInfo && !gpaInfo.exact ? "pf_all_reach_warn_range" : "pf_all_reach_warn"))}</p></div>` : ""}
    ${grouped.map(({ g, rows: gr }, gi) => {
      const body = `<p class="sec-sub">${esc(t("pf_group_" + g + "_desc" + (gpaInfo && !gpaInfo.exact && g !== "unknown" ? "_range" : "")))}</p>
      <div class="course-list">${gr.map(pfCardHtml).join("")}</div>`;
      return gi === 0
        ? `<div class="section"><h2>${esc(t("pf_group_" + g))} (${gr.length})</h2>${body}</div>`
        : fold(t("pf_group_" + g) + " (" + gr.length + ")", body, false);
    }).join("")}
    <div class="section">
      <p class="sec-sub">${esc(rows.length >= 6 ? t("pf_count_advice") : t("pf_count_advice_few", { n: rows.length }))}</p>
      ${state.region && state.region !== "any" ? `<p class="sec-sub">${esc(t("pf_region_note"))}</p>` : ""}
      ${state.budget && state.budget !== "unknown" ? `<p class="sec-sub">${esc(t("pf_budget_note"))}</p>` : ""}
    </div>
    ${(() => {
      const missingItems = [];
      if (!state.credits) missingItems.push(t("pf_item_credits"));
      if (!state.targetTerm) missingItems.push(t("pf_item_term"));
      if (!state.region) missingItems.push(t("pf_item_region"));
      if (!state.budget) missingItems.push(t("pf_item_budget"));
      if (!state.residency) missingItems.push(t("pf_item_residency"));
      if ((state.from === "cc" || state.from === "4yr") && !state.originState) missingItems.push(t("pf_item_origin_state"));
      return missingItems.length ? `<div class="section">
        <h2>${esc(t("pf_supplement_title"))}</h2>
        <p class="sec-sub">${esc(t("pf_supplement_desc", { items: missingItems.join(", ") }))}</p>
        <button class="btn-ghost" data-action="pf-supplement">${esc(t("pf_supplement_cta"))}</button>
      </div>` : "";
    })()}
    ${state.budget && state.budget !== "unknown" ? fold(t("pf_budget_check_title"), `
      <div class="checklist">
        <div class="check-item"><span class="box" aria-hidden="true"></span><div>${esc(t("pf_budget_check_1"))}</div></div>
        <div class="check-item"><span class="box" aria-hidden="true"></span><div>${esc(t("pf_budget_check_2"))}</div></div>
        <div class="check-item"><span class="box" aria-hidden="true"></span><div>${esc(t("pf_budget_check_3"))}</div></div>
      </div>
    `, false) : ""}
    ${state.apIb === "some" ? `<div class="section"><p class="sec-sub">${esc(t("pf_apib_note"))}</p></div>` : ""}
    ${missingVerified.length ? fold(t("pf_missing_title") + " (" + missingVerified.length + ")", `
      <p class="sec-sub">${esc(t("pf_missing_desc"))}</p>
      <div class="course-list">${missingVerified.map((school) => {
        const adjacent = adjacentVerifiedMajors(school, null);
        return `<div class="course">
        <div class="course-top"><span class="c-name">${esc(school.name)}</span>${badgeHtml(false)}</div>
        ${adjacent.length ? `<p class="sec-sub">${esc(t("pf_adjacent_verified"))}</p>
        <div class="status-chips">${adjacent.map((m) =>
          `<button class="status-chip" data-action="pf-pick" data-source="adjacent-verified" data-school="${esc(school.id)}" data-major="${esc(m.id)}">${esc(m.name)}</button>`).join("")}</div>` : ""}
      </div>`;
      }).join("")}</div>
    `, false) : ""}
    ${fold(t("pf_unverified_schools_title") + " (" + unverifiedAll.length + ")", `
      ${unverifiedAll.length > unverified.length ? `<p class="sec-sub">${esc(t("pf_unverified_some", { n: unverified.length, total: unverifiedAll.length }))}</p>` : ""}
      <p class="sec-sub">${esc(t("pf_unverified_desc"))}</p>
      <p class="sec-sub">${esc(t("pf_unverified_order"))}</p>
      ${unverified.length ? `<div class="course-list">${unverified.map(({ school, major }) => `<div class="course pf-unverified-card">
        <div class="course-top"><span class="c-name">${esc(school.name)}</span>${badgeHtml(false)}</div>
        <p class="sec-sub">${esc(major.name)}</p>
        <div class="status-chips">
          <button class="status-chip" data-action="pf-unverified" data-school="${esc(school.id)}">${esc(t("pf_unverified_view"))}</button>
          <a class="status-chip chip-link" data-action="pf-unverified-alert" data-school="${esc(school.id)}" data-major="${esc(major.id)}"
            href="mailto:kimhamin060307@gmail.com?subject=${encodeURIComponent("[TransferCheck] Verification alert: " + school.name + " / " + major.name)}&body=${encodeURIComponent("School: " + school.name + "\nMajor: " + major.name)}">${esc(t("pf_unverified_alert"))}</a>
        </div></div>`).join("")}</div>
      <p class="sec-sub"><button class="btn-ghost" data-action="explore-verified-cat">${esc(t("pf_unverified_verified_link"))}</button>
      <button class="btn-ghost" data-action="explore-unverified-cat">${esc(t("pf_unverified_all_link"))}</button></p>`
      : `<p class="sec-sub">${esc(t("pf_unverified_none"))}</p>
      <p class="sec-sub"><button class="btn-ghost" data-action="explore-unverified-cat">${esc(t("pf_unverified_all_link"))}</button></p>`}
    `, false)}
    ${fold(t("pf_next_title"), `
      <p class="sec-sub">1. ${esc(t(gpaInfo && !gpaInfo.exact ? "pf_next_1_range" : "pf_next_1"))}<br>2. ${esc(t("pf_next_2"))}<br>3. ${esc(t("pf_next_3"))}</p>
    `, false)}
    <div class="flow-foot">
      <button class="btn-primary" data-action="pf-share">${esc(t("pf_share"))}</button>
      <button class="btn-ghost" data-action="pf-copy">${esc(t("pf_copy_summary"))}</button>
      <span class="sec-sub" id="pfCopied" role="status"></span>
      <button class="btn-ghost" data-action="rediagnose" data-value="portfolio">${esc(t("pf_rediagnose"))}</button>
      <button class="btn-ghost" data-action="go" data-route="profile">${esc(t("pf_back_profile"))}</button>
    </div>
  </div>`;
}

function schoolCats(school, verifiedOnly) {
  return MAJOR_CATS.filter((cat) => majorForCategory(school, cat, !!verifiedOnly));
}
function screenExplore() {
  const f = exploreFilter;
  /* With the verified filter on, the category test must also use
     verified majors only — otherwise a school with verified majors in
     other areas but none in this category (e.g. Berkeley for CS) slips
     into "verified majors in this area" results. */
  let list = sortedSchools().map((school) => ({ school, vc: verifiedMajorCount(school), cats: schoolCats(school, f.verified === "verified") }));
  if (f.verified === "verified") list = list.filter((x) => x.vc > 0);
  if (f.verified === "unverified") list = list.filter((x) => x.vc === 0);
  if (f.cat !== "all") list = list.filter((x) => x.cats.includes(f.cat));
  list.sort((a, b) => f.sort === "name"
    ? a.school.name.localeCompare(b.school.name)
    : f.sort === "verified"
      ? (b.vc - a.vc) || a.school.name.localeCompare(b.school.name)
      : ((schoolRank(a.school) || 10000) - (schoolRank(b.school) || 10000)) || a.school.name.localeCompare(b.school.name));
  const chip = (type, value, label, current) =>
    `<button class="status-chip ${current === value ? "selected" : ""}" aria-pressed="${current === value}"
      data-action="explore-filter" data-type="${type}" data-value="${value}">${esc(label)}</button>`;
  return `<div class="wrap wide">
    <div class="page-head">
      <h1>${esc(t("explore_title"))}</h1>
      <p>${esc(t("explore_sub"))}</p>
    </div>
    <div class="search-box">
      <label class="sr-only" for="exploreSearch">${esc(t("explore_search_ph"))}</label>
      <input id="exploreSearch" type="search" placeholder="${esc(t("explore_search_ph"))}" autocomplete="off">
    </div>
    <div class="explore-filters">
      <div class="status-chips" role="group" aria-label="${esc(t("explore_filter_verified"))}">
        ${chip("verified", "all", t("explore_filter_all"), f.verified)}
        ${chip("verified", "verified", t("explore_filter_verified"), f.verified)}
        ${chip("verified", "unverified", t("explore_filter_unverified"), f.verified)}
      </div>
      <div class="status-chips" role="group" aria-label="${esc(t("explore_filter_cat"))}">
        ${chip("cat", "all", t("explore_filter_all"), f.cat)}
        ${MAJOR_CATS.map((c) => chip("cat", c, t("cat_" + c), f.cat)).join("")}
      </div>
      <div class="status-chips" role="group" aria-label="${esc(t("explore_sort_label"))}">
        ${chip("sort", "ranking", t("explore_sort_ranking"), f.sort)}
        ${chip("sort", "verified", t("explore_sort_verified"), f.sort)}
        ${chip("sort", "name", t("explore_sort_name"), f.sort)}
      </div>
      <p class="sec-sub" id="exploreCount">${esc(t("explore_count", { n: list.length }))}</p>
      <p class="sec-sub rank-note">${esc(t("rank_source_note"))}</p>
    </div>
    <div class="school-grid" id="exploreGrid">
      ${list.map(({ school: sc, vc }) => {
        return `<button class="school-card" data-action="explore-school" data-value="${esc(sc.id)}" data-search="${esc(sc.name.toLowerCase())}">
          <span><span class="s-name">${esc(sc.name)}</span>
          <span class="s-sub">${esc(schoolRankLabel(sc))} · ${esc(vc > 0 ? t("explore_verified_sub", { n: vc }) : t("explore_no_verified_sub"))}</span></span>
          ${vc > 0 ? badgeHtml(true) : ""}
        </button>`;
      }).join("")}
    </div>
    <div class="empty-state" id="exploreEmpty" ${list.length ? "hidden" : ""}>${esc(list.length ? t("explore_empty") : t("explore_no_match"))}</div>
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
    <div class="status-chips" role="group" aria-label="${esc(t("explore_major_filter_verified"))}">
      <button class="status-chip ${exploreMajorFilter === "all" ? "selected" : ""}" data-action="explore-major-filter" data-value="all">${esc(t("explore_major_filter_all"))}</button>
      <button class="status-chip ${exploreMajorFilter === "verified" ? "selected" : ""}" data-action="explore-major-filter" data-value="verified">${esc(t("explore_major_filter_verified"))}</button>
    </div>
    <div class="major-list" id="majorList">
      ${majorSectionsHtml(school, (m) => {
        const verified = isVerifiedMajor(m.id);
        const sub = verified ? t("major_verified_on", { date: verifiedDateFor(m.id) || "" }) : t("major_needs");
        return `<button class="opt" data-action="explore-major" data-value="${esc(school.id)}|${esc(m.id)}" data-search="${esc(m.name.toLowerCase())}">
          <span>${esc(m.name)}<span class="opt-sub">${esc(sub)}</span></span>${badgeHtml(verified)}
        </button>`;
      }, exploreMajorFilter === "verified")}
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
  const ev = evaluate(program);
  const stats = statsFor(program.school.id);
  const termInfo = admissionTermInfo(program.school.id);
  let deadlineRaw = state.targetTerm === "2028-spring"
    ? (termInfo.status === "fall_only" ? termInfo.deadlineFall : termInfo.deadlineSpring)
    : termInfo.deadlineFall;
  if (deadlineRaw && lang !== "en") {
    const months = { January: [1, "1月"], February: [2, "2月"], March: [3, "3月"], April: [4, "4月"], May: [5, "5月"], June: [6, "6月"], July: [7, "7月"], August: [8, "8月"], September: [9, "9月"], October: [10, "10月"], November: [11, "11月"], December: [12, "12月"] };
    deadlineRaw = deadlineRaw.replace(/(January|February|March|April|May|June|July|August|September|October|November|December)\s+(\d{1,2})/g,
      (m, mon, d) => lang === "ko" ? months[mon][0] + "월 " + d + "일" : months[mon][1] + d + "日");
  }
  const left = termsLeft();
  const need = terms.reduce((mx, items, i) => items.some((it) => it.kind === "required") ? i + 1 : mx, 0);
  const feasKey = left === null ? null : need <= left ? "rm_feasible_ok" : need === left + 1 ? "rm_feasible_tight" : "rm_feasible_no";
  const gpaInfo = pfGpaInfo();
  const targetGpa = ev.admit ? ev.admit.lo : (ev.gateGpa !== null && ev.gateGpa !== undefined ? ev.gateGpa : null);
  let gpaLine = "";
  if (targetGpa !== null && gpaInfo) {
    const creditsAssumed = !state.credits;
    const credits = parseFloat(state.credits) || 60;
    if (!gpaInfo.exact) {
      gpaLine = t("rm_gpa_range_note");
    } else if (gpaInfo.lo >= targetGpa) {
      gpaLine = t("rm_gpa_maintain", { target: targetGpa.toFixed(2) });
    } else {
      const needAvg = (targetGpa * (credits + 30) - gpaInfo.lo * credits) / 30;
      gpaLine = needAvg > 4
        ? t("rm_gpa_impossible", { target: targetGpa.toFixed(2) })
        : t(ev.admit ? "rm_gpa_target" : "rm_gpa_target_gate", { target: targetGpa.toFixed(2), need: needAvg.toFixed(2) });
    }
    if (creditsAssumed && gpaInfo.exact) gpaLine += " " + t("rm_credits_assumed");
  }
  const essayKey = left === null ? "rm_essay_soon" : left >= 3 ? "rm_essay_soon" : left >= 1 ? "rm_essay_now" : "rm_essay_late";
  const recKey = ev.weights && ev.weights.rec > 0 ? "rm_rec_ask" : "rm_rec_none";
  const reverseHtml = `<div class="section"><h2>${esc(t("rm_reverse_title"))}</h2>
    <p class="sec-sub">${esc(deadlineRaw ? t("rm_deadline", { deadline: deadlineRaw }) : t("rm_deadline_unknown"))}</p>
    ${(() => {
      if (state.targetTerm !== "2027-fall" || !stats) return "";
      const rawD = String(stats.deadlineFall || "");
      const mon = ["January","February","March","April","May","June","July","August","September","October","November","December"].findIndex((m) => rawD.includes(m));
      if (mon < 0) return "";
      const dl = new Date(mon >= 6 ? 2026 : 2027, mon, 28);
      return new Date() > dl ? `<p class="sec-sub"><b>${esc(t("rm_deadline_passed"))}</b></p>` : "";
    })()}
    ${left !== null ? `<p class="sec-sub">${esc(t("rm_terms_left", { terms: left, need }))}</p>
    <p class="sec-sub"><b>${esc(t(feasKey))}</b></p>` : ""}
    ${gpaLine ? `<p class="sec-sub">${esc(gpaLine)}</p>` : ""}
    <p class="sec-sub">${esc(t(essayKey))}</p>
    <p class="sec-sub">${esc(t(recKey))}</p>
  </div>`;
  return `<div class="wrap">
    <div class="page-head">
      <h1>${esc(t("roadmap_title"))}</h1>
      <p>${esc(t("roadmap_sub", { school: program.school.name, major: program.major.name }))}</p>
    </div>
    ${termWarningHtml(program)}
    ${reverseHtml}
    ${terms.length ? terms.map((items, i) => `<div class="semester">
        <h3>${esc(t("semester_n", { n: i + 1 }))}</h3>
        <ul>${items.map((it) => `<li>${esc(it.raw)}
          <span class="badge ${it.kind === "required" ? "warn" : ""}" ${it.kind === "recommended" ? 'style="background:var(--soft);color:var(--sub)"' : ""}>${esc(t(it.kind === "required" ? "chip_required" : "chip_recommended"))}${it.planned ? " · " + esc(t("state_planned")) : !it.status || it.status === "unknown" ? " · " + esc(t("st_unknown")) : ""}</span>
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
        <h3>${esc(t("boundary_free_t"))}</h3>
        <div class="amount">${t("plan_free_amount")}</div>
        <ul><li>${esc(t("free_b1"))}</li><li>${esc(t("free_b2"))}</li><li>${esc(t("free_b3"))}</li><li>${esc(t("free_b4"))}</li><li>${esc(t("free_b5"))}</li></ul>
        <button class="btn-ghost" data-action="start-diagnosis">${esc(t("home_cta"))}</button>
      </div>
      <div class="plan featured">
        <span class="plan-badge">${esc(t("season_badge"))}</span>
        <h3>${esc(t("boundary_paid_t"))}</h3>
        <div class="amount">${esc(t("paid_prep_badge"))}</div>
        <p class="sec-sub">${esc(t("boundary_paid_d"))}</p>
        <ul><li>${esc(t("paid_b1"))}</li><li>${esc(t("paid_b2"))}</li><li>${esc(t("paid_b3"))}</li><li>${esc(t("paid_b4"))}</li><li>${esc(t("paid_b5"))}</li><li>${esc(t("paid_b6"))}</li></ul>
        <button class="btn-primary" data-action="go" data-route="pricing">${esc(t("waitlist_cta"))}</button>
      </div>
      <div class="plan">
        <h3>${esc(t("plan_monthly"))}</h3>
        <div class="amount">${esc(t("paid_prep_badge"))}</div>
        <ul><li>${esc(t("monthly_f1"))}</li><li>${esc(t("monthly_f2"))}</li><li>${esc(t("paid_b5"))}</li></ul>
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
  ko: "미국 대학 편입 학교 추천·필수 과목 무료 진단 | TransferCheck",
  en: "U.S. College Transfer School Match & Prerequisite Check | TransferCheck",
  zh: "美国大学转学选校推荐·先修课免费诊断 | TransferCheck"
};
/* Meta description is rebuilt from verifiedCounts() so the numbers track
   the data. The static copy in index.html (crawlers that never run JS)
   carries no counts at all, so it cannot go stale. */
function descriptionFor(l) {
  const c = verifiedCounts();
  const d = {
    ko: "지금 학교·GPA·희망 전공만으로 맞는 편입 학교를 지금 준비 상태 기준으로 나눠 근거와 함께 보여줘요. 검증이 끝난 " + c.schools + "개교 " + c.majors + "개 전공은 공식 출처·검증 날짜와 빠진 필수 과목을 확인하고, 미검증 전공은 공식 확인 필요로 표시합니다.",
    en: "Enter your current school, GPA, and major area to see U.S. transfer schools grouped by your current readiness, with evidence. " + c.majors + " verified majors at " + c.schools + " schools show official sources, verification dates, and missing prerequisite courses.",
    zh: "只需现在的学校、GPA和希望专业，就能看到美国转学学校按目前准备状态分组及依据。" + c.schools + "所学校" + c.majors + "个已核实专业附官方来源、核实日期和还缺的必修课。"
  };
  return d[l] || d.en;
}
function applyStaticI18n() {
  document.documentElement.lang = lang;
  document.title = TITLES[lang] || TITLES.en;
  const metaDesc = document.querySelector('meta[name="description"]');
  if (metaDesc) metaDesc.setAttribute("content", descriptionFor(lang));
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    el.textContent = t(el.getAttribute("data-i18n"));
  });
  const sel = document.getElementById("langSelect");
  if (sel) sel.value = lang;
}

/* First screen is always the diagnosis start. On refresh/revisit a
   leftover flow hash must not skip it: flow routes redirect home and
   saved progress is offered only as the home "resume" choice.
   Intentional deep links (explore/major/pricing/essay/method and
   school/major share params) are preserved. */
const FLOW_ROUTES = new Set(["profile", "portfolio", "q1", "q2", "q3", "q4", "q5", "q6",
  "review", "result", "roadmap", "whatif", "micro", "compare", "transcript",
  "m1", "m2", "m3", "m4", "freelimit"]);
function initialEntryRoute(name, hasDeepLink) {
  if (hasDeepLink) return name;
  return FLOW_ROUTES.has(name) ? "home" : name;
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
const DATA_ROUTES = new Set(["q1", "q2", "q5", "q6", "review", "result", "m1", "m2", "m3", "m4", "compare", "transcript", "micro", "roadmap", "explore", "major", "portfolio", "whatif"]);
function render(preserveScroll) {
  const { name, args } = parseRoute();
  const prevScrollY = preserveScroll ? window.scrollY : 0;
  const prevSearch = {};
  const prevOpenDetails = [];
  if (preserveScroll) {
    document.querySelectorAll('input[type="search"]').forEach((input) => {
      if (input.id && input.value) prevSearch[input.id] = input.value;
    });
    document.querySelectorAll("details").forEach((d, i) => { if (d.open) prevOpenDetails.push(i); });
  }
  document.body.classList.toggle("route-home", name === "home" || !["profile","portfolio","q1","q2","q3","q4","q5","q6","m1","m2","m3","m4","compare","transcript","micro","review","result","roadmap","explore","major","pricing","essay","method","freelimit","whatif"].includes(name));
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
  if (name === "portfolio" && (!state.majorCat || !state.from || (!state.gpa && !state.gpaExact))) { go("profile"); return; }
  if (name === "q2" && !state.schoolId) { go("q1"); return; }
  if (name === "q3" && !state.majorId) { go(state.schoolId ? "q2" : "q1"); return; }
  if (name === "q4" && !state.from) { go(state.majorId ? "q3" : state.schoolId ? "q2" : "q1"); return; }
  if ((name === "q5" || name === "q6" || name === "review") && !state.gpa && !state.gpaExact) {
    go(state.from ? "q4" : state.majorId ? "q3" : state.schoolId ? "q2" : "q1"); return;
  }
  let html = null;
  switch (name) {
    case "home": html = screenHome(); trackOnce("home_view", "home_view", {}); break;
    case "profile": html = screenProfile(); break;
    case "portfolio": html = screenPortfolio(); trackOnce("portfolio_view_" + state.majorCat, "portfolio_view", { major_cat: state.majorCat || "" }); trackOnce("profile_complete_" + state.majorCat, "profile_complete", { major_cat: state.majorCat || "", gpa_exact: state.gpaExact ? "yes" : "range" }); break;
    case "q1": html = screenQ1(); break;
    case "q2": html = screenQ2(); if (!html) { go("q1"); return; } break;
    case "q3": html = screenQ3(); break;
    case "q4": html = screenQ4(); break;
    case "q5": html = screenQ5(); if (!html) { go(state.schoolId ? "q2" : "q1"); return; } break;
    case "q6": html = screenQ6(); if (!html) { go("q5"); return; } break;
    case "m1": case "m2": case "m3": case "m4": case "compare": case "transcript": {
      if (state.currentTarget < 0 || !state.targets[state.currentTarget]) { go("q1"); return; }
      html = { m1: screenM1, m2: screenM2, m3: screenM3, m4: screenM4, compare: screenCompare, transcript: screenTranscript }[name]();
      if (!html) { go("result"); return; }
      trackOnce("module_view_" + name, "module_start", { module: name });
      break;
    }
    case "micro": html = screenMicro(); trackOnce("micro_view", "micro_start", {}); break;
    case "whatif": {
      if (state.currentTarget < 0 || !state.targets[state.currentTarget]) { go("q1"); return; }
      html = screenWhatif();
      if (!html) { go("result"); return; }
      trackOnce("whatif_view_" + state.targets[state.currentTarget].majorId, "whatif_view", { school_id: state.targets[state.currentTarget].schoolId, major_id: state.targets[state.currentTarget].majorId });
      break;
    }
    case "review": html = screenReview(); if (!html) { go("q2"); return; } break;
    case "result": {
      /* Result exists only after the review step creates a target
         (or an explicit resume). Direct hash access starts over. */
      if (state.currentTarget < 0 || !state.targets[state.currentTarget]) { go("q1"); return; }
      html = screenResult();
      if (!html) { go("q1"); return; }
      trackOnce("result_view_" + state.targets[state.currentTarget].majorId, "result_view", { school_id: state.targets[state.currentTarget].schoolId, major_id: state.targets[state.currentTarget].majorId });
      trackOnce("waitlist_view_result", "waitlist_view", { context: "result" });
      break;
    }
    case "roadmap": html = screenRoadmap(); if (!html) { go("q1"); return; } break;
    case "explore": html = args[0] ? screenExploreSchool(args[0]) : screenExplore(); if (!html) { go("explore"); return; } if (args[0]) track("explore_school_view", { school_id: args[0] }); else trackOnce("explore_view", "explore_view", {}); break;
    case "major": html = screenMajorDetail(args[0], args[1]); if (!html) { go("explore"); return; } track("major_detail_view", { school_id: args[0], major_id: args[1], verified: String(isVerifiedMajor(args[1])) }); break;
    case "pricing": html = screenPricing(); trackOnce("pricing_view", "pricing_view", {}); trackOnce("waitlist_view_pricing", "waitlist_view", { context: "pricing" }); break;
    case "essay": html = screenEssay(); break;
    case "method": html = screenMethod(); trackOnce("method_view", "method_view", {}); break;
    case "freelimit": html = screenFreeLimit(); trackOnce("waitlist_view_freelimit", "waitlist_view", { context: "freelimit" }); break;
    default: html = screenHome();
  }
  app().innerHTML = html;
  if (prevOpenDetails.length) {
    const all = document.querySelectorAll("details");
    for (const i of prevOpenDetails) if (all[i]) all[i].open = true;
  }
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
        el.dataset.match = show ? "1" : "";
        if (show) visible++;
      });
      list.querySelectorAll(".major-section").forEach((sec) => {
        const any = [...sec.querySelectorAll("[data-search]")].some((el) => el.dataset.match);
        sec.style.display = any || !q ? "" : "none";
      });
      const empty = document.getElementById(emptyId);
      if (empty) empty.hidden = visible > 0;
      if (inputId === "exploreSearch") {
        const countEl = document.getElementById("exploreCount");
        if (countEl) countEl.textContent = t("explore_count", { n: visible });
      }
    });
  }
}
function captureInputs() {
  const get = (id) => { const el = document.getElementById(id); return el ? el.value.trim() : null; };
  const originState = get("originStateSel"); if (originState !== null) state.originState = originState === "" ? null : originState;
  const gpaExact = get("gpaExact"); if (gpaExact !== null) state.gpaExact = gpaExact === "" ? null : gpaExact;
  const credits = get("credits"); if (credits !== null) state.credits = credits === "" ? null : credits;
  const recentGpa = get("recentGpa"); if (recentGpa !== null) state.recentGpa = recentGpa === "" ? null : recentGpa;
  const test = get("testScore"); if (test !== null) state.testScore = test;
  const sat = get("satScore"); if (sat !== null) state.satScore = sat;
  saveState();
}
function validateNext(route) {
  const { name } = parseRoute();
  captureInputs();
  if (name === "profile") {
    if (!state.from) { pfStep = 1; render(); showFlowError(t("err_pick_one")); return false; }
    if (!state.majorCat) { pfStep = 1; render(); showFlowError(t("pf_err_major")); return false; }
    if (state.recentGpa !== null && state.recentGpa !== undefined && state.recentGpa !== "") {
      const rv = parseFloat(state.recentGpa);
      if (isNaN(rv) || rv < 0 || rv > 4) { showFlowError(t("err_gpa_exact")); return false; }
    }
    if (state.credits !== null && state.credits !== "") {
      const cv = parseFloat(state.credits);
      if (isNaN(cv) || cv < 0 || cv > 200) { showFlowError(t("err_credits")); return false; }
    }
    if (state.gpaExact !== null && state.gpaExact !== "") {
      const v = parseFloat(state.gpaExact);
      if (isNaN(v) || v < 0 || v > 4) { showFlowError(t("err_gpa_exact")); return false; }
    } else if (!state.gpa || state.gpa === "none") { showFlowError(t("err_pick_one")); return false; }
  }
  if (name === "q1" && !state.schoolId) { showFlowError(t("err_pick_school")); return false; }
  if (name === "q2" && !state.majorId) { showFlowError(t("err_pick_major")); return false; }
  if (name === "q3" && !state.from) { showFlowError(t("err_pick_one")); return false; }
  if (name === "q4") {
    if (state.credits !== null && state.credits !== "") {
      const cv = parseFloat(state.credits);
      if (isNaN(cv) || cv < 0 || cv > 200) { showFlowError(t("err_credits")); return false; }
    }
    if (state.gpaExact !== null && state.gpaExact !== "") {
      const v = parseFloat(state.gpaExact);
      if (isNaN(v) || v < 0 || v > 4) { showFlowError(t("err_gpa_exact")); return false; }
    } else if (!state.gpa) { showFlowError(t("err_pick_one")); return false; }
  }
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
    case "exec-unlock": setExecUnlocked(true); track("exec_preview_unlock", {}); render(); break;
    case "start-profile": {
      resetDiagnosis();
      pfStep = 1;
      track("home_cta_click", { entry: "profile" });
      track("profile_start", { entry: "home" });
      go("profile");
      break;
    }
    case "pf-step-next": {
      captureInputs();
      if (pfStep === 1) {
        if (!state.from) { showFlowError(t("err_pick_one")); break; }
        if (!state.majorCat) { showFlowError(t("pf_err_major")); break; }
      }
      if (pfStep === 2) {
        if (state.gpaExact !== null && state.gpaExact !== "") {
          const v = parseFloat(state.gpaExact);
          if (isNaN(v) || v < 0 || v > 4) { showFlowError(t("err_gpa_exact")); break; }
        } else if (!state.gpa || state.gpa === "none") { showFlowError(t("err_pick_one")); break; }
      }
      track("profile_step_complete", { step: String(pfStep), major_cat: state.majorCat || "" });
      pfStep = Math.min(3, pfStep + 1);
      saveState(); render();
      break;
    }
    case "pf-step-back":
      captureInputs(); pfStep = Math.max(1, pfStep - 1); saveState(); render(); break;
    case "pf-skip-optional":
      captureInputs();
      /* Skipping is not completing step 3: count it separately, and only
         once validation passes, so the funnel does not overstate how
         many users filled the optional items. */
      if (validateNext("portfolio")) {
        track("profile_optional_skip", { major_cat: state.majorCat || "" });
        go("portfolio");
      }
      break;
    case "select-apib":
      captureInputs(); state.apIb = value; saveState(); render(true); break;
    case "pf-supplement":
      track("supplement_click", { source: "portfolio" });
      pfStep = 3; go("profile"); break;
    case "rediagnose":
      track("rediagnose_click", { source: value || "" });
      pfStep = 1; go("profile"); break;
    case "explore-verified-cat":
      exploreFilter = { verified: "verified", cat: state.majorCat || "all", sort: "ranking" };
      track("explore_filter_click", { filter_type: "preset", filter_value: "verified-cat" });
      go("explore"); break;
    case "explore-unverified-cat":
      exploreFilter = { verified: "unverified", cat: state.majorCat || "all", sort: "ranking" };
      track("explore_filter_click", { filter_type: "preset", filter_value: "unverified-cat" });
      go("explore"); break;
    case "pf-unverified-alert":
      track("unverified_alert_click", { school_id: el.getAttribute("data-school") || "", major_id: el.getAttribute("data-major") || "" });
      break;
    case "select-major-cat":
      captureInputs(); state.majorCat = value; saveState(); render(true); break;
    case "select-region":
      captureInputs(); state.region = value; saveState(); render(true); break;
    case "select-apply-count":
      captureInputs(); state.applyCount = parseInt(value, 10) || null;
      track("apply_count_select", { count: String(state.applyCount || "") });
      saveState(); render(true); break;
    case "select-budget":
      captureInputs(); state.budget = value; saveState(); render(true); break;
    case "select-visa":
      captureInputs(); state.visa = value; saveState(); render(true); break;
    case "select-grad":
      captureInputs(); state.gradGoal = value; saveState(); render(true); break;
    case "pf-whatif":
      pfWhatIf = parseFloat(value) || 0; track("whatif_click", { delta: String(pfWhatIf) }); render(true); break;
    case "pf-unverified":
      track("unverified_click", { school_id: el.getAttribute("data-school") || "" });
      go("explore/" + el.getAttribute("data-school"));
      break;
    case "pf-share": {
      const text = pfShareText();
      if (navigator.share) {
        navigator.share({ title: t("pf_title2"), text, url: "https://transfercheck.vercel.app/" })
          .then(() => track("portfolio_share", { method: "native" }))
          .catch(() => { /* user cancelled */ });
      } else if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(() => {
          const el2 = document.getElementById("pfCopied"); if (el2) el2.textContent = t("pf_copied");
          track("portfolio_share", { method: "copy-fallback" });
        }).catch(() => { const el2 = document.getElementById("pfCopied"); if (el2) el2.textContent = t("pf_copy_fail"); });
      }
      break;
    }
    case "pf-copy": {
      const lines = [pfShareText()];
      const done = () => { const el2 = document.getElementById("pfCopied"); if (el2) el2.textContent = t("pf_copied"); };
      const fail = () => { const el2 = document.getElementById("pfCopied"); if (el2) el2.textContent = t("pf_copy_fail"); };
      if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(lines.join("\n")).then(done).catch(fail);
      else fail();
      track("portfolio_copy_summary", {});
      break;
    }
    case "pf-pick": {
      if (el.getAttribute("data-source") === "result-rec" &&
          state.targets.length >= FREE_TARGET_LIMIT &&
          !state.targets.some((tg) => tg.schoolId === el.getAttribute("data-school") && tg.majorId === el.getAttribute("data-major"))) {
        go("freelimit"); break;
      }
      state.schoolId = el.getAttribute("data-school");
      state.majorId = el.getAttribute("data-major");
      pendingAdd = null; saveState();
      track("portfolio_pick", { school_id: state.schoolId || "", major_id: state.majorId || "", source: el.getAttribute("data-source") || "card" });
      track("portfolio_course_check_click", { school_id: state.schoolId || "", source: el.getAttribute("data-source") || "card" });
      go("q5");
      break;
    }
    case "start-diagnosis": {
      const preset = pendingTarget;
      resetDiagnosis();
      if (preset) {
        state.schoolId = preset.schoolId;
        state.majorId = preset.majorId;
        saveState();
      }
      track("home_cta_click", { entry: preset ? "deeplink" : "school-first" });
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
      if (errEl) { errEl.textContent = ""; errEl.classList.remove("show"); }
      fetch("/api/waitlist", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, context, lang })
      }).then((r) => r.json().then((j) => ({ ok: r.ok && j.success })))
        .then(({ ok }) => {
          if (!ok) throw new Error("waitlist save failed");
          track("waitlist_submit", { context });
          demandLog({ type: "waitlist", context });
          if (doneEl) doneEl.textContent = t("wl_done");
          if (emailEl) emailEl.value = "";
        })
        .catch(() => {
          track("waitlist_submit_fail", { context });
          if (errEl) { errEl.textContent = t("wl_fail"); errEl.classList.add("show"); }
        });
      break;
    }
    case "resume-diagnosis": go(resumeDiagnosis()); break;
    case "next":
      if (validateNext(route)) {
        if (parseRoute().name === "profile" && route === "portfolio") {
          track("profile_step_complete", { step: "3", major_cat: state.majorCat || "", optional: "completed" });
        }
        track("diagnosis_step_complete", { step: parseRoute().name, next_step: route,
          school_id: state.schoolId || "", major_id: state.majorId || "",
          verified: state.majorId ? String(isVerifiedMajor(state.majorId)) : "unknown" });
        go(route);
      }
      break;
    case "retry-data": ensureData().then(render).catch(() => { app().innerHTML = dataErrorHtml(route); }); break;
    case "select-term":
      captureInputs(); state.targetTerm = value; saveState(); render(true); break;
    case "select-origin-state":
      captureInputs(); state.originState = value; saveState(); render(true); break;
    case "select-residency":
      captureInputs(); state.residency = value; saveState(); render(true); break;
    case "select-comp":
      captureInputs(); state.comp = value; saveState(); render(true); break;
    case "course-seg":
      state.courseSeg = value; saveState(); render(true); break;
    case "course-status": {
      const raw = decodeURIComponent(el.getAttribute("data-raw") || "");
      setCourseStatus(raw, value);
      render(true);
      break;
    }
    case "ladder": {
      const program = currentProgram();
      if (!program) break;
      const [gi, idx] = value.split("|").map(Number);
      const { groups } = ladderGroups(program);
      const g = groups[gi];
      if (g) g.levels.forEach((l, i) => setCourseStatus(l.raw, i <= idx ? "done" : "missing"));
      render(true);
      break;
    }
    case "trap": {
      const [key, v] = value.split("|");
      if (!state.traps) state.traps = {};
      state.traps[key] = v; saveState(); render(true); break;
    }
    case "cbelow":
      state.cBelow = value; saveState(); render(true); break;
    case "add-course": {
      const input = document.getElementById("addCourse");
      const name = input ? input.value.trim() : "";
      const program = currentProgram();
      if (name && program) {
        /* "Gen Chem 1 with lab" = lecture + lab; "Chemistry Lab" = lab only */
        const labOnly = (/\blab(oratory)?\b/i.test(name) || name.includes("실험")) && !/(with|and|&|\+)\s*lab/i.test(name) && !name.includes("포함");
        pendingAdd = { input: name, labOnly, candidates: matchCandidates(name, program) };
        render(true);
        const panel = document.querySelector(".match-panel");
        if (panel) panel.scrollIntoView({ behavior: "smooth", block: "center" });
      }
      break;
    }
    case "add-match-confirm": {
      const matched = decodeURIComponent(el.getAttribute("data-raw") || "");
      if (pendingAdd && matched) {
        if (!state.labStatus) state.labStatus = {};
        if (!state.customCourses) state.customCourses = [];
        if (pendingAdd.labOnly) {
          state.labStatus[matched] = "yes";
          state.moduleFeedback = t("add_lab_only", { matched });
        } else {
          setCourseStatus(matched, "done");
          if (/\blab(oratory)?\b/i.test(pendingAdd.input) || (pendingAdd.input.includes("실험") && pendingAdd.input.includes("포함"))) state.labStatus[matched] = "yes";
          state.moduleFeedback = t("add_added_as", { input: pendingAdd.input, matched });
        }
        state.customCourses.push({ input: pendingAdd.input, matched });
        pendingAdd = null; saveState(); render(true);
      }
      break;
    }
    case "add-match-keep": {
      if (pendingAdd) {
        if (!state.customCourses) state.customCourses = [];
        /* Unconfirmed names never satisfy a requirement until the user
           confirms a match; they stay listed as needing checking. */
        state.customCourses.push({ input: pendingAdd.input, matched: null });
        state.moduleFeedback = t("add_unmatched", { input: pendingAdd.input });
        pendingAdd = null; saveState(); render(true);
      }
      break;
    }
    case "add-match-cancel":
      pendingAdd = null; render(true); break;
    case "lab-status": {
      const raw = decodeURIComponent(el.getAttribute("data-raw") || "");
      if (!state.labStatus) state.labStatus = {};
      state.labStatus[raw] = value; saveState(); render(true);
      break;
    }
    case "select-from":
      captureInputs(); state.from = value;
      if (value === "kr") state.originState = null;
      saveState(); render(true); break;
    case "select-gpa":
      captureInputs(); state.gpa = value; saveState(); render(true); break;
    case "select-school":
      pendingAdd = null;
      if (state.schoolId !== value) { state.schoolId = value; state.majorId = null; }
      saveState(); render(true); break;
    case "select-major":
      pendingAdd = null;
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
      const prog0 = currentProgram();
      if (prog0) {
        const ev0 = evaluate(prog0);
        if (ev0.grade) {
          if (!Array.isArray(state.gradeHistory)) state.gradeHistory = [];
          const label = ev0.gradeRange ? ev0.gradeRange[0] + "~" + ev0.gradeRange[1] : ev0.grade;
          const last = state.gradeHistory[state.gradeHistory.length - 1];
          if (true) {
            state.gradeHistory.push({ id: Date.now() + "-" + Math.random().toString(36).slice(2, 8), date: new Date().toISOString().slice(0, 10), schoolId: prog0.school.id, majorId: prog0.major.id, grade: label });
            if (state.gradeHistory.length > 20) state.gradeHistory = state.gradeHistory.slice(-20);
            try { localStorage.setItem("tc_grade_history", JSON.stringify(state.gradeHistory)); } catch (e) {}
          }
          saveState();
        }
      }
      const program = currentProgram();
      const d = program ? diagnose(program, []) : null;
      track("diagnosis_complete", {
        school_id: state.schoolId || "", major_id: state.majorId || "",
        verified: state.majorId ? String(isVerifiedMajor(state.majorId)) : "unknown",
        gpa_range: state.gpa || (state.gpaExact ? "exact" : ""),
        grade: (() => { const p = currentProgram(); if (!p) return "none"; const e = evaluate(p); return e.gradeRange ? e.gradeRange.join("-") : (e.grade || "none"); })(),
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
      pendingAdd = null;
      state.currentTarget = Number(value);
      const target = state.targets[state.currentTarget];
      if (target) { state.schoolId = target.schoolId; state.majorId = target.majorId; }
      saveState(); render();
      break;
    }
    case "other-school":
      pendingAdd = null;
      if (state.targets.length >= FREE_TARGET_LIMIT) { go("freelimit"); break; }
      state.schoolId = null; state.majorId = null; saveState();
      go("q1");
      break;
    case "explore-filter": {
      const type = el.getAttribute("data-type");
      if (type && exploreFilter[type] !== undefined) exploreFilter[type] = value;
      track("explore_filter_click", { filter_type: type || "", filter_value: value || "" });
      render(true); break;
    }
    case "explore-major-filter":
      exploreMajorFilter = value;
      track("explore_filter_click", { filter_type: "major-verified", filter_value: value || "" });
      render(true); break;
    case "explore-school": exploreMajorFilter = "all"; go("explore/" + encodeURIComponent(value)); break;
    case "explore-major": {
      const [sid, mid] = value.split("|");
      go("major/" + encodeURIComponent(sid) + "/" + encodeURIComponent(mid));
      break;
    }

    case "below-toggle": {
      const raw = decodeURIComponent(el.getAttribute("data-raw") || "");
      const arr = state.modules.belowB || (state.modules.belowB = []);
      const i = arr.indexOf(raw);
      if (i === -1) arr.push(raw); else arr.splice(i, 1);
      state.modules.gradesDone = true; saveState(); render(true); break;
    }
    case "below-none":
      state.modules.belowB = []; state.modules.gradesDone = true; saveState(); render(true); break;
    case "ec-cat": {
      const arr = state.modules.ecCats || (state.modules.ecCats = []);
      const i = arr.indexOf(value);
      if (i === -1) arr.push(value); else arr.splice(i, 1);
      if (value === "none" && arr.includes("none")) state.modules.ecCats = ["none"];
      else state.modules.ecCats = arr.filter((c) => c !== "none");
      saveState(); render(true); break;
    }
    case "ec-duration": state.modules.ecDuration = value; saveState(); render(true); break;
    case "ec-role": state.modules.ecRole = value; saveState(); render(true); break;
    case "ec-related": state.modules.ecRelated = value; saveState(); render(true); break;
    case "ec-outcome": state.modules.ecOutcome = value; saveState(); render(true); break;
    case "essay-topic": state.modules.essayTopic = value; saveState(); render(true); break;
    case "essay-why": state.modules.essayWhy = value; saveState(); render(true); break;
    case "essay-status": state.modules.essayStatus = value; saveState(); render(true); break;
    case "essay-feedback": state.modules.essayFeedback = value; saveState(); render(true); break;
    case "rec-status": state.modules.recStatus = value; saveState(); render(true); break;
    case "module-save": {
      const program = moduleProgram();
      const before = program ? gradeLabelOf(evaluate(program)) : "—";
      const routeName = parseRoute().name;
      if (routeName === "m2" && (state.modules.gradesDone || (state.modules.belowB || []).length)) state.modules.gradesDone = true;
      if (routeName === "m3" && ((state.modules.ecCats || []).length || state.modules.ecDuration || state.modules.ecRole)) state.modules.ecDone = true;
      if (routeName === "m4" && (state.modules.essayTopic || state.modules.essayStatus || state.modules.recStatus)) state.modules.essayDone = true;
      saveState();
      const afterEv = program ? evaluate(program) : null;
      const after = gradeLabelOf(afterEv);
      state.moduleFeedback = before !== after
        ? (before.includes("~") && !after.includes("~")
            ? t("p2_feedback_firm", { after })
            : t("p2_feedback_changed", { before, after }))
        : t("p2_feedback_same");
      track("module_complete", { module: routeName, grade_before: before, grade_after: after });
      go("result"); break;
    }
    case "wi-gpa": case "wi-course": case "wi-upper": case "wi-ec": case "wi-essay": case "wi-reset": {
      const program = moduleProgram();
      if (!program) break;
      const wi = wiState && wiState.key === program.school.id + "|" + program.major.id ? wiState : wiReset(program);
      if (action === "wi-gpa") wi.gpaDelta = parseFloat(value) || 0;
      else if (action === "wi-course" || action === "wi-upper") {
        const raw = decodeURIComponent(el.getAttribute("data-raw") || "");
        const set = action === "wi-course" ? wi.courses : wi.upper;
        if (set.has(raw)) set.delete(raw); else set.add(raw);
      }
      else if (action === "wi-ec") wi.ec = !wi.ec;
      else if (action === "wi-essay") wi.essay = !wi.essay;
      else wiReset(program);
      track("whatif_preview", { school_id: program.school.id, major_id: program.major.id, control: action });
      render(true); break;
    }
    case "transcript-parse": {
      const ta = document.getElementById("transcriptText");
      transcriptRows = parseTranscriptText(ta ? ta.value : "");
      if (ta) ta.value = "";
      const box = document.getElementById("transcriptConfirm");
      if (box) box.innerHTML = transcriptConfirmHtml();
      track("transcript_parse", { rows_bucket: transcriptRows.length === 0 ? "0" : transcriptRows.length <= 10 ? "1-10" : "11+" });
      break;
    }
    case "transcript-toggle": {
      const i = Number(value);
      if (transcriptRows[i]) transcriptRows[i].picked = !transcriptRows[i].picked;
      const box = document.getElementById("transcriptConfirm");
      if (box) box.innerHTML = transcriptConfirmHtml();
      break;
    }
    case "transcript-apply": {
      const program = moduleProgram() || currentProgram();
      let applied = 0;
      const below = state.modules.belowB || (state.modules.belowB = []);
      for (const row of transcriptRows) {
        if (!row.picked) continue;
        if (!/^(A|B|C|P)/.test(row.grade)) continue; /* D/F/NP/W never count as completed */
        const match = program ? [...program.requiredCourses, ...program.recommendedCourses]
          .find((raw) => canonicalIds(raw).some((id) => canonicalIds(row.raw).includes(id))) : null;
        if (!match) continue; /* unmatched rows are never stored */
        setCourseStatus(match, "done");
        if (/^C/.test(row.grade) && !below.includes(match)) below.push(match);
        applied++;
      }
      if (applied) state.modules.gradesDone = true;
      transcriptRows = [];
      saveState();
      track("transcript_apply", { applied_bucket: applied === 0 ? "0" : applied <= 10 ? "1-10" : "11+" });
      state.moduleFeedback = t("p2_transcript_applied", { n: applied });
      state.courseSeg = "direct"; saveState();
      go("q5"); /* course-type questions are never skipped */
      break;
    }
    case "micro-gpa": state.micro.gpa = value; render(true); break;
    case "micro-req": state.micro.req = value; render(true); break;
    case "micro-term": state.micro.term = value; render(true); break;
    case "micro-full": {
      const preset = pendingTarget;
      const microGpa = state.micro.gpa, microTerm = state.micro.term;
      resetDiagnosis();
      if (preset) { state.schoolId = preset.schoolId; state.majorId = preset.majorId; }
      state.gpa = microGpa; state.targetTerm = microTerm;
      saveState();
      track("micro_complete", { school_id: state.schoolId || "", major_id: state.majorId || "" });
      go(state.majorId ? "q3" : "q1"); break;
    }
    case "share-optin":
      state.shareOptIn = !state.shareOptIn; render(true); break;
    case "share-copy": {
      const text = el.getAttribute("data-text") || "";
      const done = document.getElementById("shareDone");
      if (navigator.clipboard) navigator.clipboard.writeText(text).then(() => { if (done) done.textContent = t("p2_share_copied"); });
      track("share_card_copy", {}); break;
    }
    case "share-download": {
      const program = moduleProgram();
      if (!program) break;
      const ev = evaluate(program);
      const canvas = document.createElement("canvas");
      canvas.width = 1080; canvas.height = 1080;
      const ctx = canvas.getContext("2d");
      ctx.fillStyle = "#1D4ED8"; ctx.fillRect(0, 0, 1080, 1080);
      ctx.fillStyle = "#ffffff"; ctx.font = "bold 64px sans-serif";
      ctx.fillText(program.school.name, 80, 300);
      ctx.font = "48px sans-serif";
      ctx.fillText(program.major.name, 80, 400);
      ctx.font = "bold 120px sans-serif";
      ctx.fillText(ev.counts.reqDone + "/" + ev.counts.reqTotal, 80, 600);
      ctx.font = "40px sans-serif";
      ctx.fillText("TransferCheck", 80, 950);
      const a = document.createElement("a");
      a.href = canvas.toDataURL("image/png");
      a.download = "transfercheck-progress.png";
      a.click();
      track("share_card_create", { school_id: program.school.id, major_id: program.major.id });
      break;
    }
    case "ics-download": {
      const program = moduleProgram();
      if (program) downloadIcs(program);
      break;
    }
    case "diagnose-preset": {
      pendingAdd = null;
      const [sid, mid] = value.split("|");
      state.schoolId = sid; state.majorId = mid; saveState();
      if (!state.from) go("q3");
      else if (!state.gpa && !state.gpaExact) go("q4");
      else go("q5");
      break;
    }
  }
});
document.addEventListener("change", (event) => {
  if (event.target && event.target.id === "originStateSel") {
    captureInputs();
    state.originState = event.target.value === "" ? null : event.target.value;
    saveState();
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
  state.moduleFeedback = "";
  applyStaticI18n();
  render(true);
});
window.addEventListener("hashchange", render);

/* ---------- init ---------- */
try { localStorage.setItem("tc_lang", lang); } catch (e) { /* storage unavailable */ }
loadState();
applyStaticI18n();
{
  const entry = parseRoute();
  const fixed = initialEntryRoute(entry.name, !!DEEP_LINK_PARAMS.school);
  if (fixed !== entry.name) {
    try {
      const url = new URL(location.href);
      url.hash = fixed;
      history.replaceState(null, "", url);
    } catch (e) { location.hash = fixed; }
  }
}
render();
preloadDataIdle();
if (DEEP_LINK_PARAMS.school) ensureData().then(resolveDeepLink).catch(() => { /* invalid/unavailable: home stays clean */ });
let abandonSent = false;
function maybeTrackAbandon() {
  if (abandonSent) return;
  const name = parseRoute().name;
  if (["profile", "portfolio", "q1", "q2", "q3", "q4", "q5", "q6", "review"].includes(name) && (state.from || state.schoolId || state.majorCat)) {
    abandonSent = true;
    track("diagnosis_abandon", { step: name === "profile" ? "profile-" + pfStep : name, school_id: state.schoolId || "", major_id: state.majorId || "" });
  }
}
document.addEventListener("visibilitychange", () => { if (document.visibilityState === "hidden") maybeTrackAbandon(); });
window.addEventListener("pagehide", maybeTrackAbandon);
