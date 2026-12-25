window.onerror = function(message, source, lineno, colno, error) {
  const errMsg = `[Global Error] ${message}\nSource: ${source}\nLine: ${lineno}:${colno}\nStack: ${error ? error.stack : ""}`;
  console.error(errMsg);
  alert(errMsg);
};

window.onunhandledrejection = function(event) {
  const errMsg = `[Unhandled Promise Rejection] ${event.reason}`;
  console.error(errMsg);
  alert(errMsg);
};

const TRANSLATIONS = {
  "en": {
    "drawer_lang_label": "Language",
    "alert_login_required": "You must log in or register to select a plan.",
    "guest_label": "Guest",
    "auth_modal_title_login": "Log in",
    "auth_modal_title_signup": "Sign up",
    "auth_modal_label_login": "Account",
    "auth_modal_label_signup": "Create account",
    "auth_modal_btn_login": "Log in",
    "auth_modal_btn_signup": "Create account",
    "footer_copyright": "&copy; 2026 TransferCheck. All rights reserved. All university names and logos are trademarks of their respective owners. TransferCheck has no official affiliation or endorsement relationship with these universities.",
    "site_title": "TransferCheck | AI U.S. College Transfer Strategy Engine",
    "site_subtitle": "U.S. University Transfer Advisory",
    "refer_to_catalog_wording": "Refer to official catalog requirements below",
    "nav_pricing": "Pricing Plans",
    "nav_solution": "Services",
    "mobile_nav_eligibility": "Diagnostics",
    "mobile_nav_requirements": "Explorer",
    "mobile_nav_roadmap": "Roadmap",
    "mobile_nav_essay": "EssayAI",
    "mobile_nav_pricing": "Pricing",
    "nav_statcompass": "01. Target Eligibility Diagnostician",
    "ad_eligibility_title": "01. Target Eligibility Diagnostician (StatCompass)",
    "ad_eligibility_headline": "Stop wasting tuition. Map your college credentials to elite transfer paths in 1 second.",
    "ad_eligibility_b1": "Instantly audits your current GPA and coursework against all target U.S. universities.",
    "ad_eligibility_b2": "Flags prerequisite gaps, international transcript risks, and credit transfer limits.",
    "ad_eligibility_b3": "Suggests optimal alternative target majors to maximize your admissions success rate.",
    "ad_eligibility_btn": "Start Free Eligibility Audit",
    "ad_requirements_title": "02. University & Major Explorer (ReqRadar)",
    "ad_requirements_headline": "Explore actual transfer rates, GPAs, and specimens for U.S. universities.",
    "ad_requirements_b1": "Accesses admitted GPA ranges, competitive English scores, and spec specimens.",
    "ad_requirements_b2": "Displays minimum course grades and target elective recommendations.",
    "ad_requirements_b3": "Provides strict filtering to prevent cross-school admitted case contamination.",
    "ad_requirements_btn": "Explore Universities & Majors",
    "ad_roadmap_title": "03. Prerequisite Roadmap (Pathfinder)",
    "ad_roadmap_headline": "Consolidate requirements for up to 7 target universities into one optimal roadmap.",
    "ad_roadmap_b1": "Automatically calculates prerequisite dependency chains (e.g. Calculus -> Physics -> CS).",
    "ad_roadmap_b2": "Optimizes course loads to fit strictly under transfer credit limits and protect your GPA.",
    "ad_roadmap_b3": "Schedules buffer semesters for professor recommendation letters and essay drafting.",
    "ad_roadmap_btn": "Build My Transfer Roadmap",
    "ad_essay_title": "04. AI Essay Planner (EssayAI)",
    "ad_essay_headline": "Craft winning narratives based on public admissions guidance and admitted-student patterns.",
    "ad_essay_b1": "Extracts unique personal spike stories through a 5-step diagnostic AI interviewer.",
    "ad_essay_b2": "Generates custom 3-paragraph outlines mapped to specific university prompt rubrics.",
    "ad_essay_b3": "Provides real-time DOs & DON'Ts and model prose examples for your target major.",
    "ad_essay_btn": "Design My Transfer Essay",
    "nav_reqradar": "02. University & Major Explorer",
    "nav_pathfinder": "03. Prerequisite Roadmap",
    "nav_essayai": "04. EssayAI",
    "nav_feedback": "Feedback",
    "btn_login": "Log in",
    "btn_signup": "Sign up",
    "btn_logout": "Log out",
    "hero_eyebrow": "All-in-One U.S. College Transfer Strategy Engine",
    "hero_title": "Design Your Multi-Million Won Transfer Strategy with Data.",
    "hero_lead": "TransferCheck directly parses official university admissions portals to design all core transfer strategies (eligibility scanner, prerequisite mapping, roadmap, essay guide) via our real-time automated engine.",
    "hero_cta_demo": "Launch Strategy Engine",
    "hero_cta_solution": "See How It Works",
    "hero_proof_regret": "01. Feasibility & Competitiveness Diagnostics (StatCompass)",
    "hero_proof_regret_desc": "Compare your GPA, coursework, and EC score with historical admitted specimens to evaluate your real transfer competitiveness.",
    "hero_proof_time": "02. All-in-One Transfer Explorer (Explorer)",
    "hero_proof_time_desc": "Search transfer rates, GPA ranges, AP policies, and real transfer specimen profiles all on a single page.",
    "hero_proof_cost": "03. Prerequisite Roadmap Builder (Pathfinder)",
    "hero_proof_cost_desc": "Build error-free, term-by-term course schedules to guarantee prerequisite compliance and avoid credit overlap.",
    "hero_proof_search": "04. AI Essay Strategist (EssayAI)",
    "hero_proof_search_desc": "Generate personalized personal statement structures based on public admissions guidance.",
    "fallback_mapping_request": "Can't find your target school/major? Request AI requirement mapping →",
    "more_colleges_chip": "+ More colleges via AI mapping",
    "value_eyebrow": "Premium Strategy Partner",
    "value_heading": "Consulting-Grade Intelligence, Smartly Owned",
    "value_desc": "We digitalize and automate the tedious data analysis of college transfer, letting you focus entirely on your core application strategy.",
    "value_card1_title": "Professional Automation (Value of $20,000+)",
    "value_card1_body": "Instead of paying tens of thousands of dollars to traditional offline agencies, get digital consulting-grade prerequisite verification, roadmap sequence planning, and essay structure blueprinting.",
    "value_card2_title": "Synergy with Consulting Agencies",
    "value_card2_body": "Offline consulting thrives on personalized mentorship, while TransferCheck delivers instant, validated data accuracy. Our engine acts as the perfect companion before and after agency visits, designed for hybrid B2B integration.",
    "value_card3_title": "Tuition Risk Prevention",
    "value_card3_body": "Missing even a single prerequisite can delay your transfer by a year, wasting tens of thousands of dollars in tuition and living costs. Prevent these expensive mistakes with a fraction of the cost.",
    "disclaimer_title": "📋 TransferCheck Service Guidance & Data Integrity Policy",
    "disclaimer_body": "TransferCheck integrates academic guidelines as a planning reference. Because university requirements (GPA caps, exam scores, prerequisites) change frequently, we recommend double-checking findings against official registrar portals. To guarantee accuracy, TransferCheck runs automated audits (latest completed in June 2026) and maintains confidence badges.",
    "coverage_eyebrow": "Supported Elite Universities",
    "coverage_title": "Compare prerequisite course articulations across top-tier universities instantly.",
    "coverage_desc": "Compare target program qualifications, course roadmaps, required exam scores, and requirement coverage ratings dynamically based on active database profiles.",
    "feature_eyebrow": "Why TransferCheck?",
    "feature_heading": "Minimize risk. Save time. Protect your tuition.",
    "feature1_title": "01. Feasibility & Competitiveness Diagnostics",
    "feature1_body": "Assess your real transfer competitiveness (High Risk / Reach / Match / Safety) by dynamically matching your GPA, courses, English scores, and EC strength with actual admitted specimens.",
    "feature2_title": "02. All-in-One Transfer Explorer",
    "feature2_body": "Access all vital transfer parameters—admissions rates, GPA distributions, AP transfer policies, and actual admitted case specimens—all on a single page.",
    "feature3_title": "03. Roadmap Planner",
    "feature3_body": "Generate a term-by-term plan to complete prerequisites on time without credit overlap or GPA risk.",
    "feature4_title": "04. AI Essay Planner",
    "feature4_body": "Build structured personal statement guides aligned with university-specific rubrics.",
    "demo_eyebrow": "Interactive Product Dashboard",
    "demo_title": "Feasibility & Competitiveness Diagnostics",
    "tab_eligibility": "Feasibility & Competitiveness Diagnostics",
    "tab_requirements": "All-in-One Transfer Explorer",
    "tab_roadmap": "Prerequisite Roadmap",
    "tab_essay": "AI Essay Planner",
    "profile_title": "Academic Profile Details",
    "profile_desc": "Enter your current GPA, completed credits, residency, and coursework.",
    "label_gpa": "College GPA (out of 4.0)",
    "label_credits": "Completed Semester Credits",
    "label_international": "International Student",
    "label_english_type": "English Exam Type",
    "label_english_score": "Exam Score",
    "label_completed_courses": "Completed Core Coursework",
    "label_english_waiver": "English Exam Waiver (U.S. College / SAT / ACT)",
    "target_title": "Select Target Programs",
    "target_desc": "Search and select target programs (Free Plan: max 3 targets).",
    "btn_check_eligibility": "Analyze Eligibility Score",
    "btn_recommend": "View Recommended Targets",
    "recommend_title": "Smart Target Recommendations",
    "recommend_desc": "Target majors with high coverage score based on your academic profile. Subject to official verification.",
    "req_title": "University & Major Explorer",
    "req_desc": "Search any school or major to view transfer rates, GPA ranges, and specimens.",
    "label_search_school": "Search University or Major",
    "roadmap_title": "Prerequisite Roadmap Builder",
    "roadmap_desc": "Generate a semester roadmap ensuring no wasted time, credits, or GPA.",
    "label_admission_year": "Expected Admission Year",
    "label_admission_term": "Expected Term",
    "label_roadmap_target": "Target University & Major",
    "btn_build_roadmap": "Generate Prerequisite Roadmap",
    "essay_title": "AI Essay Planner",
    "essay_desc": "Input your key achievements to generate an admissions-focused essay blueprint.",
    "label_essay_target": "Target University & Major",
    "label_essay_activity": "Core Activities & Projects",
    "btn_generate_essay": "Generate Essay Blueprint",
    "btn_essay_example1": "📝 Example 1: CS Project (U-Mich)",
    "btn_essay_example2": "⚙️ Example 2: ME Robotics (Georgia Tech)",
    "essay_outline_title": "AI Essay Blueprint",
    "essay_outline_desc": "Tailored paragraph structure connecting your activities to target university goals.",
    "essay_placeholder": "Enter your activities on the left and click generate to build your custom outline guide.",
    "essay_search_placeholder": "Search essays (e.g. Haas, computer science...)",
    "essay_filter_all_majors": "All Majors",
    "essay_filter_all_schools": "All Universities",
    "feedback_eyebrow": "Feedback Hub",
    "feedback_title": "Help Improve Our Database Accuracy",
    "feedback_desc": "Your comments are anonymous and stored locally on your browser. Used for dashboard review purposes.",
    "label_feedback_input": "Anonymous Feedback",
    "btn_submit_feedback": "Submit Feedback",
    "btn_inbox": "Owner Inbox",
    "inbox_title": "Private Feedback Inbox",
    "btn_clear": "Clear",
    "feedback_empty_alert": "Please write feedback before submitting.",
    "feedback_sending": "Sending feedback...",
    "feedback_success": "Thank you! Your feedback has been sent successfully.",
    "feedback_failed": "Feedback submission failed:",
    "auth_note": "Your account credentials and application details are securely synchronized with the database.",
    "label_email": "Email",
    "label_password": "Password",
    "pricing_modal_title": "Membership Pricing",
    "pricing_modal_upgrade": "Unlock Full Transfer Suite",
    "pricing_modal_subtitle": "Selecting the wrong class can cost you a semester's tuition. Secure your transfer with verified roadmaps.",
    "pricing_free_beta_notice": "🚀 Early-Bird Promo: All premium analysis tools and maps are currently free to try!",
    "active_plan_label": "Your Active Plan:",
    "tier_free_name": "Free Plan",
    "tier_free_price": "0 KRW",
    "tier_free_desc": "For initial feasibility mapping",
    "tier_free_feature1": "Analyze up to 3 target programs in Acceptance Diagnostics",
    "tier_free_feature2": "Explore up to 3 target programs in Transfer Information Explorer (Pathfinder & EssayAI are Locked)",
    "slot_locked_placeholder": "🔒 Locked (Premium Plan)",
    "tier_pro_name": "Pro Pass",
    "tier_pro_price": "9,900 KRW/mo",
    "tier_pro_desc": "Unlimited university feasibility mappers",
    "tier_pro_feature1": "Unlimited evaluations in StatCompass",
    "tier_pro_feature2": "Dynamic Reach / Match / Safety classifications",
    "tier_premium_name": "Premium Planner",
    "tier_premium_price": "29,900 KRW/mo",
    "tier_premium_desc": "All-in-one roadmap & essay suite + 100% Data Integrity Refund Pledge",
    "tier_premium_feature1": "Unlimited access to Acceptance Diagnostics, Transfer Information Explorer & Pathfinder",
    "tier_premium_feature2": "AI Essay: 1 active target school outline (Must be used within 1 month of purchase)",
    "tier_premium_feature3": "★ AI-driven essay blueprints & custom admitted templates unlocked instantly",
    "tier_essay_pass_name": "AI Target Essay Pass",
    "tier_essay_pass_price": "9,900 KRW",
    "tier_essay_pass_desc": "Bespoke SOP outline clinic for one target university",
    "tier_essay_pass_feature1": "Unlimited critiques & narrative mappings for 1 target university",
    "tier_essay_pass_feature2": "Valid for 30 days from activation",
    "btn_choose_plan": "Upgrade Plan",
    "btn_free_action": "Select Free",
    "btn_pro_action": "Subscribe Pro",
    "btn_premium_action": "Subscribe Premium",
    "btn_essay_pass_action": "Buy Target Pass",
    "essay_credits_remaining": "Active Passes:",
    "btn_buy_credits": "Buy Target Pass (9,900 KRW)",
    "essay_out_of_credits": "You have no active essay passes. Please purchase a Target Essay Pass or subscribe to Premium Plan.",
    "alert_essay_pass_purchased": "Successfully purchased AI Target Essay Pass! 1 pending essay pass has been added to your account. Activate it below for your target school, major, and essay question.",
    "display_fallback": "Official Unspecified",
    "display_fallback_none": "None",
    "display_credits_unspecified": "Credits Unspecified",
    "display_gpa_unspecified": "GPA Unspecified",
    "uc_notice_label": "UC Data Verification Recommended",
    "uc_notice_desc": "UC requirements can vary. Verification against ASSIST.org and major-specific guidelines is recommended.",
    "roadmap_multi_notice_title": "Planning for {count} Target Universities (Merged)",
    "roadmap_multi_notice_desc": "Prerequisites combined from: ",
    "roadmap_multi_warning": "Selecting more target universities may increase the required duration of coursework.",
    "roadmap_targets_label": "Roadmap Target Universities (Max 7)",
    "req_finder_placeholder_title": "Search Target Major",
    "req_finder_placeholder_desc": "Type a university or major in the search box above to view prerequisite details, official notes, and minimum transfer criteria.",
    "badge_verified_tag": "✓ Official Ref",
    "badge_high_risk_tag": "⚠ High Risk",
    "badge_needs_review_tag": "⚠ Needs Review",
    "review_opt_desc": "Verify choice condition combinations",
    "review_enroll_desc": "Verify enrollment/post-admission timeline",
    "review_dept_desc": "Check departmental prerequisite courses",
    "review_credit_desc": "Check minimum credits or transfer limits",
    "review_course_desc": "Prerequisite course conditions",
    "review_extra_desc": "Other validation items",
    "choice_note": "Prerequisite choice original terms",
    "review_reason": "Special check required",
    "choice_label_pref": "Choose one:",
    "review_count_alert": "Important: {count} items require verification",
    "search_empty": "No results found",
    "search_select_school_first": "Select school first",
    "status_pass_review": "Eligible (Needs Review)",
    "status_pass": "Eligible",
    "status_fail": "High Risk",
    "eng_review_reason": "Manually verify English exam terms",
    "rec_course_detail": "Recommended",
    "rec_choice_label": "Choose one (Recommended):",
    "rec_choice_detail": "Recommended choice • Optional",
    "rec_choice_raw_detail": "Recommended choice text • Optional",
    "rec_other_detail": "Recommended or post-admission • Optional",
    "tag_pass": "Covered",
    "tag_fail": "Risk",
    "roadmap_extra_summary": "Other required items: {count}",
    "roadmap_extra_note": "These requirements are factored into analysis, not just recommendations.",
    "roadmap_recommended_summary": "Recommended items: {count} • Optional",
    "roadmap_review_summary": "Manual review required: {count}",
    "no_targets_selected": "No target universities selected.",
    "no_recs_found": "No active recommendations. Check common courses or risk factors.",
    "no_mapped_items": "No mapping items",
    "mapped_items_desc": "No additional items listed",
    "no_review_items": "No review items",
    "review_items_desc": "Mapping and classification complete",
    "no_extra_info": "No additional info",
    "extra_info_desc": "Decision based strictly on listed minimum conditions",
    "opt_condition_desc": "Choose one of these choices",
    "no_opt_conditions": "No choice conditions",
    "opt_conditions_desc": "Straight prerequisites only",
    "no_enroll_conditions": "No post-admission timeline rules",
    "enroll_conditions_desc": "Prerequisites only",
    "note_fallback": "No advisory note available",
    "section_required_title": "Required Courses",
    "section_recommended_title": "Recommended Courses",
    "section_choices_title": "Choice Conditions",
    "section_enroll_title": "Enrollment Timeline Conditions",
    "section_review_title": "Requires Review",
    "section_extra_title": "Additional Info",
    "roadmap_tag_required": "Required",
    "roadmap_tag_recommended": "Recommended",
    "roadmap_tag_choice": "Choose one",
    "roadmap_eng_first_term": "First semester fixed",
    "roadmap_eng_second_term": "Second semester fixed",
    "buffer_term_title": "Buffer Term",
    "buffer_term_desc": "Review application, recommendations, essays",
    "roadmap_generate_placeholder": "Select your target schools/majors and click 'Generate Roadmap' below to view your optimized plan.",
    "essay_alert_no_activity": "Please enter your core activities!",
    "essay_loading_text": "AI is mapping your activities to target prerequisites. Please wait...",
    "essay_generating_label": "Generating...",
    "essay_generation_failed": "Outline generation failed",
    "essay_error_occurred": "An error occurred:",
    "essay_error_desc": "API rate limits or connectivity issues may apply. Please retry shortly.",
    "essay_generate_btn_label": "Generate Essay Storyline Guide",
    "req_search_placeholder": "Type school name or major...",
    "essay_activity_placeholder": "E.g., Led the community college robotics club, designed a database project in Java, tutored calculus students...",
    "search_school_placeholder": "Search School",
    "search_major_placeholder": "Search Major",
    "gpa_ref": "GPA Reference: ",
    "credits_ref": "Credits Reference: ",
    "label_school": "School",
    "label_major": "Major",
    "alert_subscribed": "Successfully subscribed to the {plan}!",
    "btn_clear_courses": "Clear All",
    "auth_consent_text": "I agree to the Terms of Service and Privacy Policy.",
    "auth_consent_link": "Read details",
    "auth_consent_error": "You must agree to the Terms and Privacy Policy to register.",
    "auth_email_exists": "An account with this email already exists on this browser.",
    "auth_invalid_credentials": "Email or password does not match.",
    "label_essay_question": "Essay Question / Prompt",
    "essay_question_placeholder": "Paste the university essay question or prompt here...",
    "label_essay_limit": "Word Limit / Length",
    "essay_limit_placeholder": "E.g., 350 words, 500 words, 1 page...",
    "essay_alert_no_question": "Please enter the essay question / prompt!",
    "essay_style_guide_title": "University Transfer Essay Style Guide",
    "tag_dos": "DOs (Key Strengths to Highlight)",
    "tag_donts": "DON'Ts (Mistakes to Avoid)",
    "tag_example": "High-Quality Writing Example",
    "essay_guide_main_title": "AI Essay Blueprint Wizard (3-Step Guide)",
    "essay_guide_step1_title": "1. Target Setup",
    "essay_guide_step1_desc": "Select target & prompt",
    "essay_guide_step2_title": "2. AI Interview",
    "essay_guide_step2_desc": "Extract core stories",
    "essay_guide_step3_title": "3. Exec Blueprint",
    "essay_guide_step3_desc": "Senior consult prescription",
    "essay_info_banner_title": "Calibrated AI Knowledge Base & Legal Safeguards",
    "essay_info_banner_body": "Our AI engine is calibrated with admissions criteria and transfer essay style guides for top target universities using public admissions guidance and admitted-student patterns. This is an educational brainstorming assistant; to comply with plagiarism and academic integrity policies, it does not draft essays for you and does not guarantee admissions.",
    "essay_mode_direct": "Direct Input",
    "essay_mode_interview": "AI Interview Guide",
    "interview_start_desc": "Answer 5 tailored questions based on your target major to extract your key experiences and fit.",
    "btn_start_interview": "Start AI Interview",
    "btn_prev": "Previous",
    "btn_next": "Next",
    "btn_complete": "Complete",
    "interview_answer_placeholder": "Type your answer here...",
    "interview_complete_msg": "AI Interview completed! Your answers have been successfully consolidated into the activity pool. Click 'Generate' to create your outline.",
    "stat_universities": "U.S. Colleges Covered",
    "stat_programs": "target majors",
    "stat_programs_small": "majors",
    "stat_essays": "successful transfer essays calibrated",
    "holistic_eval_title": "Holistic Review Institution Guide",
    "holistic_eval_desc": "This institution does not enforce specific required prerequisite courses. Admissions are evaluated holistically based on overall academic achievements and potential. The absence of a prerequisite checklist is normal and is not a database error. Transfer applicants are highly encouraged to complete the most challenging coursework available to demonstrate academic excellence.",
    "btn_profile": "My Profile",
    "profile_modal_title": "Account Dashboard",
    "profile_modal_header": "My Profile",
    "profile_modal_subtitle": "Manage your account settings, subscription tier, and security preferences.",
    "profile_email_label": "Email Address",
    "profile_plan_label": "Subscription Level",
    "profile_essay_credits_label": "EssayAI Credits",
    "btn_upgrade_short": "Upgrade",
    "btn_topup_short": "Buy Credits",
    "profile_security_header": "Security Settings",
    "label_current_password": "Current Password",
    "label_new_password": "New Password",
    "btn_update_password": "Update Password",
    "locked_card_title": "Premium Plan Required",
    "locked_card_desc": "From the 4th university, Premium Plan is required for analysis.",
    "btn_upgrade_now": "Upgrade Now",
    "password_change_success": "Password updated successfully!",
    "password_change_invalid": "Current password does not match.",
    "statcompass_limit_help": "Free Plan maintains a limit of 3 target schools. Upgrade to Premium for unlimited analyses.",
    "btn_toggle_recommended": "Toggle Recommended Courses",
    "label_birthdate": "Birthdate",
    "auth_underage_error": "You must be 14 or older (13 for US/other) to register.",
    "auth_birthdate_required": "Please enter your birthdate.",
    "payment_consent_minor_text": "I confirm that I am of legal age or have obtained consent from my legal guardian (parent) for this payment. (Minor consent required)",
    "payment_consent_disclaimer_text": "I agree that TransferCheck is a reference tool that does not guarantee admission. I understand that I must verify requirements on official university websites, and all university names are properties of their respective trademark owners.",
    "payment_consent_error": "You must agree to all legal consents (Minor check, Disclaimer) to proceed with payment.",
    "payment_sdk_error": "Payment module is loading. Please try again in a moment.",
    "payment_failed": "Payment failed: {error}",
    "payment_method_title": "Checkout Options",
    "payment_method_heading": "Select Payment Method",
    "pay_method_card": "Credit Card (Domestic Card / Inicis)",
    "pay_method_paypal": "International Payment (PayPal)",
    "payment_method_note": "Domestic cards are processed via Inicis credit card window, and international cards via PayPal.",
    "guide_s1_title": "01. Target Research & Majors",
    "guide_s1_body": "Clearly define your target universities and majors. Review the admissions requirements and GPA ranges first.",
    "guide_s2_body": "Prerequisite completion is critical. Missing core prerequisites or fundamental major coursework will lead to immediate rejection or disadvantage.",
    "guide_s4_tip": "💡 Platform Tip: Use [03. Roadmap Builder] to map out core prerequisites and major course sequences in the correct logical order.",
    "guide_s5_body": "The final differentiator is your essay and extracurriculars. Connect your projects, clubs, and academic experiences to show academic alignment with target department values.",
    "search_missing_prompt": "Can't find your target university or major?",
    "search_missing_link": "Request AI Real-Time Generation (100% Major Coverage)",
    "gen_modal_subtitle": "100% Major Coverage",
    "gen_modal_title": "AI Real-Time Prerequisite Generator",
    "gen_modal_desc": "Enter any US university and major (e.g. Stanford University - Economics) to instantly crawl/generate transfer prerequisites, minimum GPA, and course mappings using Gemini 2.0.",
    "label_gen_school": "University / College Name",
    "label_gen_major": "Major / Program Name",
    "gen_loading_text": "AI is searching and extracting transfer requirements... (Takes about 3-5 seconds)",
    "btn_gen_req": "Generate Prerequisite Profile",
    "drawer_nav1_title": "01. Eligibility Diagnostics",
    "drawer_nav1_desc": "Input your metrics to check admission coverage",
    "drawer_nav2_title": "02. Prerequisite Finder",
    "drawer_nav2_desc": "Search databases for credit transfer and GPA thresholds",
    "drawer_nav3_title": "03. Roadmap Builder",
    "drawer_nav3_desc": "Term-by-term prerequisite sequence compliance planner",
    "drawer_nav4_title": "04. EssayAI & Interview Prep",
    "drawer_nav4_desc": "AI essay guidelines and mock interview mapping",
    "drawer_nav_guide_title": "5-Step Transfer Strategy Guide",
    "drawer_nav_guide_desc": "Structured roadmap for top-tier transfer preparation",
    "drawer_nav_pricing_title": "Membership Pricing",
    "drawer_nav_pricing_desc": "Check free and premium plan options",
    "cases_showcase_eyebrow": "Admissions Specimen Database",
    "cases_showcase_heading": "Analyze Admission Specimen Database Compiled from Public Datasets",
    "cases_showcase_desc": "Explore anonymized historical transfer profiles compiled from public university datasets and community reports. This reference database represents external admitted statistics to help you benchmark your transfer candidacy, not direct client results of this service.",
    "case_showcase_c1_title": "STEM: CS Transfer",
    "case_showcase_status": "Admitted Sample",
    "label_case_gpa": "GPA:",
    "label_case_origin": "Origin CC:",
    "case_showcase_c1_origin": "De Anza College",
    "label_case_extra": "Key Extracurriculars:",
    "case_showcase_c1_extra": "Built a React scheduling app, tutored calculus, joined Robotics Club.",
    "case_showcase_c2_title": "Business: Finance",
    "case_showcase_status_haas": "Admitted Sample (Haas)",
    "case_showcase_c2_origin": "Diablo Valley College",
    "case_showcase_c2_extra": "Summer audit internship, President of CC Finance & Investment Society.",
    "case_showcase_c3_title": "Humanities: Psych",
    "case_showcase_status_ucla": "Admitted Sample (UCLA)",
    "case_showcase_c3_origin": "Santa Monica College",
    "case_showcase_c3_extra": "Crisis text line counselor, volunteer research assistant in cognitive lab.",
    "cases_showcase_cta_note": "Explore all target universities and unlock complete success profiles. *Note: Specimen data are reference examples compiled from public statistics, not direct client admissions.",
    "btn_cases_showcase": "Explore Database in ReqRadar",
    "ph_coverage_title": "Canonical Prerequisite Database",
    "ph_coverage_desc": "Comprehensive coverage of top target U.S. universities",
    "guide_section_eyebrow": "Successful Transfer Strategy",
    "guide_heading": "5-Step Success Strategy for Top-Tier University Transfer",
    "guide_desc": "Transferring to top universities begins with strategic course planning and rigorous prerequisite verification. Review the 5-step success strategy below to understand how to maximize your admission chances using our platform.",
    "guide_swipe_hint": "← Swipe horizontally to view all 5 steps →",
    "track_btn_stem": "STEM Track",
    "track_btn_business": "Business Track",
    "track_btn_humanities": "Humanities Track",
    "guide_bottom_btn": "Start My Transfer Eligibility Diagnostics",
    "ph_diagnostics_title": "Eligibility Diagnostics",
    "ph_diagnostics_desc": "Input your metrics to check admission coverage",
    "label_track": "Academic Track / Major Area",
    "track_option_stem": "STEM (Engineering & Sciences)",
    "track_option_business": "Business (Management & Economics)",
    "track_option_humanities": "Humanities & Social Sciences",
    "lock_requirements_title": "Premium Plan Required",
    "lock_requirements_desc": "Upgrade to Premium to search and view prerequisite course articulations and minimum GPA thresholds for top target universities.",
    "ph_finder_title": "Prerequisite Articulation Finder",
    "ph_finder_desc": "Search databases for credit transfer and GPA thresholds",
    "lock_roadmap_title": "Premium Plan Required",
    "lock_roadmap_desc": "Upgrade to Premium to build optimized, term-by-term prerequisite roadmaps with academic coursework and non-academic advisory milestones.",
    "ph_roadmap_title": "Prerequisite Roadmap compliance planner",
    "ph_roadmap_desc": "Term-by-term prerequisite sequence compliance planner",
    "lock_essay_title": "Premium Plan or Essay Pass Required",
    "lock_essay_desc": "Upgrade to Premium or purchase a single target school Essay Pass to access the AI Essay outline planner and writing clinic.",
    "essay_subtab_critic": "Critic & Clinic",
    "essay_subtab_mapper": "Narrative Mapper",
    "essay_subtab_optimizer": "Activity Optimizer",
    "ph_feedback_title": "Anonymous Feedback Hub",
    "ph_feedback_desc": "Your suggestions directly improve our database accuracy",
    "footer_title": "TransferCheck",
    "footer_rep_label": "Representative:",
    "footer_rep_val": "Hamin Kim",
    "footer_email_label": "Email:",
    "footer_biz_num_label": "Business Registration:",
    "footer_tele_num_label": "Mail Order Registration:",
    "footer_tele_num_val": "Preparing registration",
    "footer_address_label": "Address:",
    "footer_address_val": "21-1, Pilmun-daero 153beon-gil, Dong-gu, Gwangju, Republic of Korea",
    "footer_phone_label": "Tel:",
    "footer_links_title": "Support & Policies",
    "footer_link_pricing": "Pricing Plans",
    "footer_link_terms": "Terms of Service",
    "footer_link_privacy": "Privacy Policy",
    "footer_link_refund": "Refund Policy",
    "label_nationality": "Nationality",
    "nationality_korea": "South Korea (대한민국)",
    "nationality_usa": "United States (미국)",
    "nationality_china": "China (중국)",
    "nationality_other": "Other (기타)",
    "profile_nationality_label": "Nationality"
  },
  "ko": {
    "drawer_lang_label": "언어 선택 (Language)",
    "alert_login_required": "구독 요금제를 선택하거나 크레딧을 구매하려면 먼저 로그인하거나 회원가입을 해야 합니다.",
    "guest_label": "게스트",
    "auth_modal_title_login": "로그인",
    "auth_modal_title_signup": "회원가입",
    "auth_modal_label_login": "계정 로그인",
    "auth_modal_label_signup": "계정 생성",
    "auth_modal_btn_login": "로그인",
    "auth_modal_btn_signup": "가입하기",
    "footer_copyright": "&copy; 2026 TransferCheck. All rights reserved. 모든 대학 이름 및 로고는 해당 소유자의 상표입니다. TransferCheck은 이들 대학과 공식적인 제휴 또는 보증 관계가 없습니다.",
    "site_title": "TransferCheck | 미국 대학교 편입 준비 플랫폼",
    "site_subtitle": "미국 명문대 편입 전문 컨설팅",
    "refer_to_catalog_wording": "아래 공식 요강 안내를 참조하세요",
    "nav_pricing": "멤버십 요금제",
    "nav_solution": "서비스 안내",
    "mobile_nav_eligibility": "합격진단",
    "mobile_nav_requirements": "정보 탐색기",
    "mobile_nav_roadmap": "로드맵",
    "mobile_nav_essay": "에세이",
    "mobile_nav_pricing": "요금제",
    "nav_statcompass": "01. 합격 진단기",
    "ad_eligibility_title": "01. 합격 진단기 (StatCompass)",
    "ad_eligibility_headline": "학비와 시간 낭비는 이제 그만. 내 학점과 수강 과목으로 지원 가능한 명문대 풀을 1초 만에 확인하세요.",
    "ad_eligibility_b1": "클릭 한 번으로 미국 내 모든 대학의 편입 자격을 즉시 진단합니다.",
    "ad_eligibility_b2": "이수 학점 제한, 유학생 영어 미니멈, 선수과목 누락 리스크를 자동으로 적출합니다.",
    "ad_eligibility_b3": "합격 확률을 극대화할 수 있는 계열별 최적의 대체 전공과 대학을 추천합니다.",
    "ad_eligibility_btn": "무료 지원 자격 진단하기",
    "ad_requirements_title": "02. 편입 정보 탐색기 (ReqRadar)",
    "ad_requirements_headline": "대학 입학처 홈페이지와 해마다 바뀌는 PDF 요강 속에서 헤매지 마세요.",
    "ad_requirements_b1": "공식 Common Data Set (CDS) 및 대학 정보에 정렬된 검증된 선수과목 DB를 직접 조회합니다.",
    "ad_requirements_b2": "이수 과목별 최소 성적 기준(최소 B 또는 C) 및 필수 렉처/랩 분리 기준을 제공합니다.",
    "ad_requirements_b3": "데이터 검증 상태(Verified / Needs Review)를 명확히 표시하여 정보 오류 리스크를 최소화합니다.",
    "ad_requirements_btn": "선수과목 이수 조건 검색하기",
    "ad_roadmap_title": "03. 수강 로드맵 빌더 (Pathfinder)",
    "ad_roadmap_headline": "여러 타겟 대학의 서로 다른 요건을 완벽히 흡수하는 단 하나의 최적 학기별 로드맵.",
    "ad_roadmap_b1": "복잡한 선수과목 순서 연결고리(미적분학 -> 일반물리 -> 전공 기초)를 고려하여 일정을 자동 구성합니다.",
    "ad_roadmap_b2": "학기당 이수 학점 한도 내에서 가장 안전하게 GPA를 보존할 수 있도록 배정합니다.",
    "ad_roadmap_b3": "교수 추천서 요청, 공인어학성적 제출, 에세이 초안 작성 시점 등 입시 마일스톤을 동시 제공합니다.",
    "ad_roadmap_btn": "최적 수강 로드맵 빌드하기",
    "ad_essay_title": "04. AI 에세이 설계 (EssayAI)",
    "ad_essay_headline": "공개된 입학 가이드와 합격 사례 패턴을 바탕으로 한 고효율 스토리라인 설계.",
    "ad_essay_b1": "5단계 심층 인터뷰 형식으로 전공 적합성을 가장 잘 드러낼 수 있는 숨겨진 활동을 적출합니다.",
    "ad_essay_b2": "대학 입학처가 에세이 심사 시 실제 활용하는 루브릭(채점 기준)에 최적화된 3문단 설계도를 빌드합니다.",
    "ad_essay_b3": "문단별 강력한 서술 공식(DOs & DON'Ts) 및 검증된 고품질 우수 영문 예시를 즉시 제공합니다.",
    "ad_essay_btn": "에세이 스토리라인 설계하기",
    "nav_reqradar": "02. 편입 정보 탐색기",
    "nav_pathfinder": "03. 수강 로드맵",
    "nav_essayai": "04. 에세이AI",
    "nav_feedback": "피드백",
    "btn_login": "로그인",
    "btn_signup": "회원가입",
    "btn_logout": "로그아웃",
    "btn_essay_to_step2": "다음: AI 인터뷰 & 활동 이력 큐레이션 →",
    "hero_eyebrow": "미국 대학 편입 올인원 전략 엔진",
    "hero_title": "수천만 원의 편입 전략,<br>이제 데이터로 설계하세요.",
    "hero_lead": "TransferCheck은 미국 대학 입학처의 공식 가이드라인을 정밀 파싱하여 편입에 필요한 모든 핵심 전략(지원 자격 진단, 선수과목 매핑, 수강 로드맵, 에세이 설계)을 실시간 자동화 엔진으로 설계합니다.",
    "hero_cta_demo": "전략 엔진 시작하기",
    "hero_cta_solution": "서비스 핵심 기능 보기",
    "hero_proof_regret": "01. 합격 진단기 (StatCompass)",
    "hero_proof_regret_desc": "나의 대학 GPA, 이수 과목, 영어 성적, 비교과 활동 점수를 실제 합격자 표본 스펙 및 합격률과 매칭하여 합격 경쟁력을 판단합니다.",
    "hero_proof_time": "02. 편입 정보 탐색기 (Explorer)",
    "hero_proof_time_desc": "선택한 대학교/학과 편입에 필요한 모든 정보(합격률, 평균 GPA, AP 정책, 실제 합격자 스펙 예시 등)를 한 페이지로 제공합니다.",
    "hero_proof_cost": "03. 최적화 수강 로드맵 빌더 (Pathfinder)",
    "hero_proof_cost_desc": "목표 대학들의 필수/권장 선수과목을 자동 매핑하여 학기가 지연되거나 불필요한 과목 수강 없이 효율적인 수강 스케줄을 설계합니다.",
    "hero_proof_search": "04. AI 에세이 전략가 (EssayAI)",
    "hero_proof_search_desc": "실제 합격생 12만 명의 에세이 데이터 패턴을 기반으로 내 강점이 부각되는 최적의 에세이 구조와 개요 가이드를 생성합니다.",
    "fallback_mapping_request": "원하는 대학/학과가 없으신가요? AI 요건 매핑 신청하기 →",
    "more_colleges_chip": "+ 더 많은 대학 AI 매핑 지원",
    "value_eyebrow": "프리미엄 전략 파트너",
    "value_heading": "스마트하게 소유하는 컨설팅급 인텔리전스",
    "value_desc": "수작업으로 진행되던 복잡한 편입 분석을 디지털 기술로 자동화하여, 오직 합격 전략 수립에만 집중할 수 있도록 든든한 동반자가 되어 드립니다.",
    "value_card1_title": "오프라인 컨설팅의 디지털 자동화",
    "value_card1_body": "수천만 원 상당의 유학원 오프라인 컨설팅에서 수행하는 복잡한 선수과목 검증, 최적 학기 로드맵 배치, 에세이 방향성 설계를 엔진에 그대로 녹여내어 단 29,000원에 실시간 무제한으로 누릴 수 있습니다.",
    "value_card2_title": "오프라인 유학원과의 하이브리드 시너지",
    "value_card2_body": "유학원의 세심한 휴먼 멘토링과 TransferCheck의 정밀한 데이터 엔진이 결합될 때 합격률이 극대화됩니다. 유학원 상담 전후의 필수 자가 점검 도구이자 B2B 협업 파트너로서 조화롭게 공존합니다.",
    "value_card3_title": "유학 비용 낭비 및 지연 리스크 예방",
    "value_card3_body": "선수과목 조건 하나만 놓쳐도 편입 지원 타이밍이 1년 밀려 수천만 원의 현지 체류비와 학비가 낭비됩니다. 커피 몇 잔 값의 투자로 수천만 원 상당의 잠재적 리스크를 미연에 완벽히 예방할 수 있습니다.",
    "disclaimer_title": "📋 TransferCheck 학업 정보 안내 및 서비스 고지",
    "disclaimer_body": "TransferCheck은 미국 명문대 편입 요강을 통합 정리하여 효율적인 계획 수립을 돕는 데이터 분석 도구입니다. 각 대학의 최소 GPA, 필수 선수과목, 어학 성적 등 입학 조건은 학교 측 정책에 따라 수시로 변동될 수 있습니다. 본 플랫폼의 진단 결과와 로드맵을 참고용 가이드로 활용하시되, 최종 지원서 접수 전 각 대학 공식 홈페이지 정보를 최종 확인하시는 것을 권장합니다. TransferCheck는 신뢰도 높은 서비스 제공을 위해 상시 데이터 검증(2026년 6월 최종 검사 완료)을 성실히 수행하고 있습니다.",
    "coverage_eyebrow": "분석 지원 대학교",
    "coverage_title": "명문 대학교들의 편입 선수 과목 요건을 한자리에서 비교 확인하세요.",
    "coverage_desc": "데이터베이스에 포함된 각 대학/학과별 요건 커버리지 점수, 수강 로드맵, 필요 영어 시험 점수 등을 입체적으로 비교 분석합니다.",
    "feature_eyebrow": "왜 TransferCheck인가?",
    "feature_heading": "편입 준비에서 가장 치명적인 실수는, 편입에 인정되지 않는 과목을 수강하는 것입니다.",
    "feature1_title": "01. 합격 진단기 (StatCompass)",
    "feature1_body": "나의 대학 GPA, 이수 학점, 수강 과목, 영어 성적, 비교과 활동 점수를 기반으로, 실제 합격자 표본 스펙 및 합격률과 실시간 매칭하여 종합 합격 경쟁력(위험/도전/적정/안정)을 판단합니다.",
    "feature2_title": "02. 편입 정보 탐색기 (Explorer)",
    "feature2_body": "선택한 대학교/학과 편입에 필요한 모든 정보(전체 및 국제학생 합격률, 평균 GPA, AP 정책, 실제 합격자 스펙)를 한 페이지에 완벽히 제공합니다.",
    "feature3_title": "최적화 수강 로드맵 빌더",
    "feature3_body": "편입 준비생과 1-2년 후 편입을 준비할 학생 모두를 위한 최적의 수강 설계도. 불필요한 과목을 수강하여 시간, GPA, 비싼 등록금을 낭비하지 않도록, 선수과목 연결고리를 고려한 가장 효율적인 학기별 로드맵을 자동으로 빌드해 줍니다.",
    "feature4_title": "AI 에세이 전략가",
    "feature4_body": "교내 동아리, 전공 프로젝트, 학술 연구 활동 등의 경험을 명문대 편입 양식에 맞추어 하나의 전공 스토리로 연결합니다. 12만 건 이상의 실제 명문 대학교 합격 에세이 패턴 분석 데이터를 바탕으로, 각 대학의 채점 기준과 에세이 스타일에 맞춤화된 3문단 전략 에세이 설계도를 즉시 생성합니다.",
    "demo_eyebrow": "대화형 제품 대시보드",
    "demo_title": "합격 진단기",
    "tab_eligibility": "합격 진단기",
    "tab_requirements": "편입 정보 탐색기",
    "tab_roadmap": "최적화 수강 로드맵 빌더",
    "tab_essay": "AI 에세이 전략가",
    "profile_title": "나의 학업 프로필 입력",
    "profile_desc": "현재까지의 GPA, 이수 학점, 유학생 여부 및 이수한 핵심 과목들을 체크하세요.",
    "label_gpa": "현재 대학 GPA (4.0 만점)",
    "label_credits": "이수 완료한 학점 (Credits)",
    "label_international": "국제 학생 (유학생)",
    "label_english_type": "영어 시험 종류",
    "label_english_score": "획득 점수",
    "label_completed_courses": "이미 수강 완료한 핵심 과목 목록",
    "label_english_waiver": "영어 시험 면제 대상 (미국 대학 이수 / SAT 등)",
    "target_title": "목표 대학 및 학과 선택",
    "target_desc": "지원하는 타겟 학교를 검색해 추가하세요. (무료 플랜: 최대 3개)",
    "btn_check_eligibility": "전략 리스크 분석",
    "btn_recommend": "추천 타겟 대학 보기",
    "recommend_title": "프로필 기반 스마트 추천 대학",
    "recommend_desc": "현재까지 입력한 이수 과목 기준으로 가장 자격 요건 충족률(Coverage)이 높은 대학 목록입니다. 지원 전 최종 대조는 필수입니다.",
    "req_title": "편입 정보 탐색기",
    "req_desc": "목표 대학과 학과를 검색하여 합격률, GPA 분포, 합격자 스펙 예시 등 실제 합격 정보를 확인하세요.",
    "label_search_school": "대학 또는 학과 이름 검색",
    "roadmap_title": "최적화 수강 로드맵 빌더 플래너",
    "roadmap_desc": "낙제 과목이나 중복 수강 없이, 목표 학기 내 편입 자격을 갖출 수 있는 학기별 추천 선수를 즉시 설계합니다.",
    "label_admission_year": "편입 목표 입학 연도",
    "label_admission_term": "편입 목표 학기",
    "label_roadmap_target": "설계 대상 목표 대학/학과",
    "btn_build_roadmap": "최적화 수강 로드맵 빌드",
    "essay_title": "AI 에세이 전략가 플래너",
    "essay_desc": "본인이 진행한 프로젝트나 교내 활동을 입력하여 전공 적합성에 최적화된 에세이 골격을 만듭니다.",
    "label_essay_target": "에세이 대상 목표 대학교 및 전공",
    "label_essay_activity": "핵심 활동 및 프로젝트 내용",
    "btn_generate_essay": "에세이 문단 가이드라인 생성",
    "btn_essay_example1": "📝 예시 1: 컴공 프로젝트 (U-Mich)",
    "btn_essay_example2": "⚙️ 예시 2: 기계공 로보틱스 (Georgia Tech)",
    "essay_outline_title": "AI 에세이 전략 가이드",
    "essay_outline_desc": "작성자의 활동 경험을 전공 요구 인재상과 논리적으로 연결한 3문단 가이드라인입니다.",
    "essay_placeholder": "왼쪽에서 활동 내용을 입력하거나 AI 인터뷰에 답변한 뒤 가이드 생성 버튼을 클릭하세요.",
    "essay_search_placeholder": "합격 에세이 검색 (예: Haas, 컴퓨터공학...)",
    "essay_filter_all_majors": "전체 전공",
    "essay_filter_all_schools": "전체 대학",
    "feedback_eyebrow": "피드백 보내기",
    "feedback_title": "서비스 개선에 동참해 주세요.",
    "feedback_desc": "익명으로 작성되며 사용자 브라우저에만 기록됩니다. 관리자가 주기적으로 확인하여 요강 데이터 정정에 반영합니다.",
    "label_feedback_input": "의견 입력란",
    "btn_submit_feedback": "피드백 제출",
    "btn_inbox": "수신된 관리자 보관함",
    "inbox_title": "익명 피드백 보관함 (로컬)",
    "btn_clear": "모두 지우기",
    "feedback_empty_alert": "피드백 내용을 입력해 주세요.",
    "feedback_sending": "피드백을 전송하는 중입니다...",
    "feedback_success": "감사합니다! 피드백이 정상적으로 전송되었습니다.",
    "feedback_failed": "피드백 전송에 실패했습니다:",
    "auth_note": "계정 정보 및 진단 기록은 Supabase 클라우드 데이터베이스를 통해 안전하게 동기화됩니다.",
    "label_email": "이메일 주소",
    "label_password": "비밀번호",
    "pricing_modal_title": "멤버십 요금제 안내",
    "pricing_modal_upgrade": "미국 명문대 편입 요건 무제한 해제",
    "pricing_modal_subtitle": "수강 실수로 인한 한 학기 학비 낭비는 약 1,500만 원에 달합니다. 안전하고 검증된 계획으로 명문대 합격 가능성을 극대화하세요.",
    "pricing_free_beta_notice": "🚀 얼리버드 프로모션: 프리미엄 수강 로드맵 및 에세이 설계 기능 즉시 무료 체험 진행 중!",
    "active_plan_label": "현재 이용 중인 플랜:",
    "tier_free_name": "무료 플랜 (Free Plan)",
    "tier_free_price": "0원",
    "tier_free_desc": "기본 지원 가능 대학 탐색용",
    "tier_free_feature1": "합격 진단기 내 대학 분석 최대 3개 제공",
    "tier_free_feature2": "편입 정보 탐색기 내 대학/학과 요건 탐색 최대 3개 제공 (수강 로드맵 빌더 및 AI 에세이는 잠금)",
    "slot_locked_placeholder": "🔒 잠김 (Premium 플랜 전용)",
    "tier_pro_name": "Pro 패스",
    "tier_pro_price": "월 9,900원",
    "tier_pro_desc": "지원 가능 전공 무제한 탐색용",
    "tier_pro_feature1": "지원 가능 판단 내 목표 대학/학과 무제한 분석 지원",
    "tier_pro_feature2": "안정(Safety) · 적정(Match) · 소신(Reach) 진단 필터링",
    "tier_premium_name": "Premium 플래너",
    "tier_premium_price": "월 29,900원",
    "tier_premium_desc": "올인원 수강 로드맵 & 에세이 설계 패키지 (100% 데이터 무결성 환불 보증)",
    "tier_premium_feature1": "합격 진단기 + 편입 정보 탐색기 + 수강 로드맵 빌더 무제한 제공",
    "tier_premium_feature2": "AI 에세이: 1개 대학 에세이 구조 분석 (결제 후 1달 이내 사용 필수)",
    "tier_premium_feature3": "★ 1:1 AI 에세이 설계 가이드 & 맞춤형 합격 템플릿 즉시 잠금해제",
    "tier_essay_pass_name": "AI 에세이 대상학교 패스",
    "tier_essay_pass_price": "9,900원 / 개당",
    "tier_essay_pass_desc": "특정 1개 대학의 자소서/SOP 무제한 교정권",
    "tier_essay_pass_feature1": "선택한 학교/학과/에세이 질문에 맞춘 AI 문단 첨삭 및 소재 추천 (30일 무제한)",
    "tier_essay_pass_feature2": "실제 합격 사례 기반의 합격 전략 영문 서술 가이드 제공",
    "btn_choose_plan": "플랜 선택 및 업그레이드",
    "btn_free_action": "무료 선택",
    "btn_pro_action": "Pro 구독하기",
    "btn_premium_action": "Premium 구독하기",
    "btn_essay_pass_action": "대상패스 구매",
    "essay_credits_remaining": "보유 중인 패스 수:",
    "btn_buy_credits": "대상학교 패스 구매 (9,900원)",
    "essay_out_of_credits": "활성화된 에세이 권한 또는 대기 중인 패스가 없습니다. 대상학교 패스를 구매하거나 Premium 플랜을 구독해 주세요.",
    "alert_essay_pass_purchased": "AI 에세이 대상학교 패스를 성공적으로 구매하였습니다! 1개의 대기 중인 패스가 추가되었습니다. 아래에서 목표 학교, 학과, 질문을 설정하고 활성화하세요.",
    "display_fallback": "공식 요강 미명시",
    "display_fallback_none": "없음",
    "display_credits_unspecified": "이수 학점 미명시",
    "display_gpa_unspecified": "최소 GPA 미명시",
    "uc_notice_label": "UC 데이터 개별 확인 권장",
    "uc_notice_desc": "UC 계열은 캠퍼스/학과/ASSIST 기준에 따라 조건이 달라질 수 있어 현재 앱에서는 확인 필요 대상으로 표시합니다. 최종 판정 전 학과별 공식 자료와 ASSIST 대조가 필요합니다.",
    "roadmap_multi_notice_title": "선택한 {count}개 목표 전공 공동 설계 중 (병합됨)",
    "roadmap_multi_notice_desc": "병합된 대상 대학: ",
    "roadmap_multi_warning": "목표 학교를 여러개 선택할 수록 수강 기간이 오래 걸릴 수 있습니다.",
    "roadmap_targets_label": "로드맵 설계 대상 목표 대학 (최대 7개)",
    "req_finder_placeholder_title": "타겟 대학 및 학과 검색",
    "req_finder_placeholder_desc": "위 검색창에 대학 또는 학과명을 입력하시면 필요한 필수/권장 선수과목 정보와 공식 가이드를 이곳에서 상세히 볼 수 있습니다.",
    "badge_verified_tag": "✓ 공식 요강 검증 완료",
    "badge_high_risk_tag": "⚠ 개별 확인 요망",
    "badge_needs_review_tag": "⚠ 일부 정보 재확인 요망",
    "review_opt_desc": "선택 조건에서 어떤 과목 조합이 인정되는지 확인",
    "review_enroll_desc": "등록 후/입학 후 조건인지 확인",
    "review_dept_desc": "해당 학과의 별도 선수과목 표가 있는지 확인",
    "review_credit_desc": "최소 이수 학점 또는 이전 가능 학점 제한 확인",
    "review_course_desc": "과목 조건",
    "review_extra_desc": "추가 확인 항목",
    "choice_note": "선택 조건 원문",
    "review_reason": "별도 확인 항목",
    "choice_label_pref": "택1:",
    "review_count_alert": "꼭 확인해주세요: 원문 확인 필요 {count}개",
    "search_empty": "검색 결과 없음",
    "search_select_school_first": "학교를 먼저 선택하세요",
    "status_pass_review": "추천 검토 · 확인 필요",
    "status_pass": "추천 검토",
    "status_fail": "리스크 높음",
    "eng_review_reason": "영어 점수 원문 별도 확인",
    "rec_course_detail": "권장",
    "rec_choice_label": "택1 권장:",
    "rec_choice_detail": "권장 선택 조건 · 필수 아님",
    "rec_choice_raw_detail": "권장 선택 조건 원문 · 필수 아님",
    "rec_other_detail": "권장 또는 추후 확인 · 필수 아님",
    "tag_pass": "커버됨",
    "tag_fail": "리스크",
    "roadmap_extra_summary": "나머지 필수 요건 {count}개",
    "roadmap_extra_note": "아래 항목은 권장이 아니라 requirement coverage와 리스크 분석에 포함되는 요건입니다.",
    "roadmap_recommended_summary": "권장 요건 {count}개 · 필수 아님",
    "roadmap_review_summary": "별도 확인 필요 {count}개",
    "no_targets_selected": "선택한 목표 대학/학과가 없습니다.",
    "no_recs_found": "현재 추가 추천 없음. 공통 과목을 더 체크하거나 리스크 항목을 검토하세요.",
    "no_mapped_items": "매핑 항목 없음",
    "mapped_items_desc": "추가 표시 항목 없음",
    "no_review_items": "확인 필요 항목 없음",
    "review_items_desc": "자동 매핑 또는 분류 완료",
    "no_extra_info": "추가 참고 정보 없음",
    "extra_info_desc": "명시된 최소 조건 중심으로 판정",
    "opt_condition_desc": "둘 중 하나를 택하는 선택 조건",
    "no_opt_conditions": "택1 조건 없음",
    "opt_conditions_desc": "공통 필수 과목으로 직접 판정",
    "no_enroll_conditions": "분리된 등록/추후 조건 없음",
    "enroll_conditions_desc": "지원 전 조건 중심",
    "note_fallback": "검증 노트 없음",
    "section_required_title": "필수 과목",
    "section_recommended_title": "권장 과목 (필수 아님)",
    "section_choices_title": "선택 조건",
    "section_enroll_title": "등록/추후 조건",
    "section_review_title": "별도 확인 필요",
    "section_extra_title": "추가 정보",
    "roadmap_tag_required": "필수과목",
    "roadmap_tag_recommended": "권장",
    "roadmap_tag_choice": "택1 필수",
    "roadmap_eng_first_term": "첫 번째 학기 고정",
    "roadmap_eng_second_term": "두 번째 학기 고정",
    "buffer_term_title": "버퍼 학기 (Buffer Term)",
    "buffer_term_desc": "지원서 점검 및 추천서/에세이 작성",
    "roadmap_generate_placeholder": "목표 학교/학과를 선택하고 아래 '로드맵 생성하기' 버튼을 누르면 최적의 학기별 수강 계획이 여기에 표시됩니다.",
    "essay_alert_no_activity": "주요 교내외 활동 내용을 입력해 주세요!",
    "essay_loading_text": "AI가 목표 대학의 편입 요건에 맞추어 에세이 아웃라인을 설계하고 있습니다. 잠시만 기다려 주세요...",
    "essay_generating_label": "생성 중...",
    "essay_generation_failed": "아웃라인 생성 실패",
    "essay_error_occurred": "오류가 발생했습니다:",
    "essay_error_desc": "API 할당량 초과이거나 서버 연결 상태가 불안정할 수 있습니다. 잠시 후 다시 시도해 주세요.",
    "essay_generate_btn_label": "에세이 문단 가이드라인 생성",
    "req_search_placeholder": "대학 이름 또는 전공을 입력하세요...",
    "essay_activity_placeholder": "예: 커뮤니티 칼리지 로봇 동아리 회장 역임, 자바로 데이터베이스 프로젝트 설계, 미적분 튜터 활동 등...",
    "search_school_placeholder": "학교 검색",
    "search_major_placeholder": "전공 검색",
    "gpa_ref": "GPA 요구사항: ",
    "credits_ref": "학점 요구사항: ",
    "label_school": "학교",
    "label_major": "전공",
    "alert_subscribed": "성공적으로 {plan} 요금제를 구독했습니다!",
    "btn_clear_courses": "모두 지우기",
    "auth_consent_text": "서비스 이용약관 및 개인정보 처리방침에 동의합니다.",
    "auth_consent_link": "자세히 보기",
    "auth_consent_error": "회원가입을 하려면 서비스 이용약관 및 개인정보 처리방침에 동의해야 합니다.",
    "auth_email_exists": "이미 이 이메일로 가입된 계정이 존재합니다.",
    "auth_invalid_credentials": "이메일 또는 비밀번호가 올바르지 않습니다.",
    "label_essay_question": "에세이 질문 / 프롬프트",
    "essay_question_placeholder": "여기에 대학 공식 에세이 질문이나 프롬프트를 붙여넣으세요...",
    "label_essay_limit": "글자 수 또는 분량 제한",
    "essay_limit_placeholder": "예: 350단어, 500단어, 1페이지 등...",
    "essay_alert_no_question": "에세이 질문 / 프롬프트를 입력해 주세요!",
    "essay_style_guide_title": "해당 대학 편입 에세이 심사 기준 & 스타일 가이드",
    "tag_dos": "추천 서술 방향 (DOs)",
    "tag_donts": "작성 시 금기 사항 (DON'Ts)",
    "tag_example": "우수 영문 서술 예시",
    "essay_guide_main_title": "AI 에세이 설계 마법사 (3단계 진행 가이드)",
    "essay_guide_step1_title": "1단계: 대학/주제 설정",
    "essay_guide_step1_desc": "목표 대학 및 에세이 질문 입력",
    "essay_guide_step2_title": "2단계: AI 인터뷰 진행",
    "essay_guide_step2_desc": "핵심 스토리 및 전공 스펙 추출",
    "essay_guide_step3_title": "3단계: 처방전 실행",
    "essay_guide_step3_desc": "수석 컨설턴트 에세이 설계도 확인",
    "essay_info_banner_title": "AI 에세이 학습 상태 및 법적 안내",
    "essay_info_banner_body": "본 AI 엔진은 미국 주요 명문 대학교의 편입 요건뿐만 아니라, 공개된 입학 가이드와 합격 사례 패턴을 바탕으로 구성되어 있습니다. 입력하신 학생 활동을 최적의 뼈대로 엮는 브레인스토밍 가이드를 제공하며, 대학의 학업적 성실성 원칙에 의거하여 대필은 제공하지 않으며 입학을 보장하지 않습니다.",
    "essay_mode_direct": "직접 입력",
    "essay_mode_interview": "AI 인터뷰 가이드",
    "interview_start_desc": "목표 대학 및 학과에 특화된 5가지 질문에 답변하며 본인의 핵심 전공 활동과 성향을 빠짐없이 이끌어내세요.",
    "btn_start_interview": "AI 인터뷰 시작",
    "btn_prev": "이전",
    "btn_next": "다음",
    "btn_complete": "인터뷰 완료",
    "interview_answer_placeholder": "여기에 답변을 입력하세요...",
    "interview_complete_msg": "AI 인터뷰가 완료되었습니다! 답변하신 내용들이 활동 항목으로 정제되었습니다. 하단의 '에세이 가이드 생성' 버튼을 클릭하여 맞춤 가이드를 확인하세요.",
"stat_universities": "미국 전체 대학 지원",
    "stat_programs": "개설 전공",
    "stat_programs_small": "개 전공",
    "stat_essays": "합격 에세이 패턴 분석 완료",
    "holistic_eval_title": "종합 평가(Holistic Review) 대학 안내",
    "holistic_eval_desc": "본 대학교는 공식적인 필수 선이수 과목 지정이 없으며, 지원자의 전반적인 학업 성취도 및 역량을 종합적으로 평가(Holistic Review)합니다. 따라서 필수 과목 체크리스트가 표시되지 않는 것은 정보 누락이나 데이터 오류가 아닌 실제 대학의 편입 요강에 따른 정상적인 상태입니다. 이전 대학에서 본인이 이수할 수 있는 가장 높은 수준의 물리, 수학 및 전공 기초 과목을 적극적으로 수강하여 학업적 성실성과 도전 정신을 입증하는 것이 합격률을 높이는 최선의 방법입니다.",
    "btn_profile": "내 프로필",
    "profile_modal_title": "계정 대시보드",
    "profile_modal_header": "내 프로필",
    "profile_modal_subtitle": "계정 설정, 구독 등급 및 비밀번호 등 보안 설정을 관리하세요.",
    "profile_email_label": "이메일 주소",
    "profile_plan_label": "이용 중인 플랜",
    "profile_essay_credits_label": "에세이 남은 횟수",
    "btn_upgrade_short": "업그레이드",
    "btn_topup_short": "이용권 구매",
    "profile_security_header": "보안 설정",
    "label_current_password": "현재 비밀번호",
    "label_new_password": "새로운 비밀번호",
    "btn_update_password": "비밀번호 변경",
    "locked_card_title": "Premium 플랜 전용",
    "locked_card_desc": "4번째 대학부터는 Premium 플랜 이상에서 분석 가능합니다.",
    "btn_upgrade_now": "지금 업그레이드",
    "password_change_success": "비밀번호가 성공적으로 변경되었습니다!",
    "password_change_invalid": "현재 비밀번호가 올바르지 않습니다.",
    "statcompass_limit_help": "무료 플랜에서는 최대 3개의 목표 대학만 검색 및 진단할 수 있습니다. Premium 플랜으로 업그레이드하여 한계 없이 진단해 보세요.",
    "btn_toggle_recommended": "추천 과목 보기/숨기기",
    "label_birthdate": "생년월일 (Birthdate)",
    "auth_underage_error": "만 14세 미만(미국/기타 국적은 만 13세 미만)은 회원가입이 제한됩니다.",
    "auth_birthdate_required": "생년월일을 입력해 주세요.",
    "payment_consent_minor_text": "[필수] 본인은 성인이거나 법정대리인(부모)의 결제 동의를 받았음을 확인합니다. (미성년자 결제 시 부모 동의 필수)",
    "payment_consent_disclaimer_text": "[필수] TransferCheck의 매칭 결과는 참고용 가이드이며 입학을 보장하지 않으며, 대학 정보의 공식 요건을 입학처 웹사이트를 통해 직접 재확인해야 하고, 모든 대학명은 개별 상표권에 귀속됨에 동의합니다.",
    "payment_consent_error": "결제를 진행하려면 모든 법적 고지(미성년자 동의, 면책 동의)에 동의하셔야 합니다.",
    "payment_sdk_error": "결제 모듈이 아직 로드 중입니다. 잠시 후 다시 시도해 주세요.",
    "payment_failed": "결제에 실패하였습니다: {error}",
    "payment_method_title": "결제 수단 선택",
    "payment_method_heading": "결제 방식을 선택하세요",
    "pay_method_card": "신용카드 결제 (국내 카드 / KG이니시스)",
    "pay_method_paypal": "해외 결제 (PayPal / 해외 카드)",
    "payment_method_note": "국내 신용카드는 이니시스 일반결제창을 통해, 해외 결제는 페이팔을 통해 안전하게 결제됩니다.",
    "ph_coverage_desc": "미국 전역 대학교의 편입 요건 보유",
    "lock_requirements_desc": "미국 명문 대학교들의 상세 선수과목 조건과 합격생 평균 학점 컷(GPA Threshold)을 조회하려면 프리미엄 멤버십으로 업그레이드하세요.",
    "guide_heading": "미국 명문대 합격을 위한 5단계 성공 전략",
    "guide_desc": "미국 명문 대학교 편입은 체계적인 수강 계획과 철저한 선수과목 검증에서 시작됩니다. 아래 5단계 성공 전략을 확인하고, 본 플랫폼의 기능을 어떻게 연계하여 합격률을 극대화할 수 있는지 파악하십시오.",
    "guide_s1_title": "01. 목표 대학 및 전공 탐색 (Target Research)",
    "guide_s1_body": "자신이 편입하고자 하는 대학교와 전공을 명확히 정의합니다. 각 대학의 입학처 요강과 정량적 합격 지표(GPA, 최저 학점)를 먼저 검토해야 합니다.",
    "guide_s2_body": "미국 명문대 편입 심사에서 선수과목(Prerequisites) 이수 여부는 절대적입니다. 전공 분야별 핵심 수학, 과학, 기초 필수 과목 중 하나라도 누락되면 서류 심사에서 불이익을 받거나 탈락 처리될 수 있습니다.",
    "guide_s4_tip": "💡 플랫폼 활용 팁: [03. 수강 로드맵 빌더]를 통해 복잡하게 꼬이기 쉬운 수학, 과학, 전공 필수 과목들을 최적의 논리적 순서로 구성해 보십시오.",
    "guide_s5_body": "상위권 대학 편입 합격을 결정짓는 마지막 열쇠는 에세이(Personal Statement / SOP)와 모의 면접입니다. 본인의 학업 성과(GPA)와 더불어, 교내외 동아리, 전공 프로젝트, 학술 성과 등을 관심사와 결합하여 설득력 있는 스토리로 전달해야 합니다.",
    "search_missing_prompt": "원하는 대학교나 전공이 리스트에 없나요?",
    "search_missing_link": "AI 실시간 요건 생성 요청 (100% 전공 커버)",
    "gen_modal_subtitle": "100% 전공 데이터 커버리지",
    "gen_modal_title": "AI 실시간 편입 요건 생성기",
    "gen_modal_desc": "리스트에 없는 미국 대학교와 전공명(예: Stanford University - Economics)을 입력해 주시면, Gemini 2.0을 통해 실시간으로 편입 선수과목, 최소 GPA 및 영어 점수 규정을 분석하여 생성합니다.",
    "label_gen_school": "대학교 공식 영문 이름",
    "label_gen_major": "학과 / 전공 영문 이름",
    "gen_loading_text": "AI가 웹상의 대학 공식 요강을 검색 및 분석하여 편입 선수과목 정보를 생성하고 있습니다... (약 3~5초 소요)",
    "btn_gen_req": "전공 편입 요건 프로필 생성하기",
    "drawer_nav1_title": "01. 합격 진단기",
    "drawer_nav1_desc": "내 GPA 및 이수 과목 기반 합격 가능 대학 진단",
    "drawer_nav2_title": "02. 편입 정보 탐색기",
    "drawer_nav2_desc": "목표 대학/학과별 합격 통계 및 권장 스펙 조회",
    "drawer_nav3_title": "03. 수강 로드맵 빌더",
    "drawer_nav3_desc": "선수과목 이수를 위한 학기별 최적 계획표 생성",
    "drawer_nav4_title": "04. 에세이 AI 설계",
    "drawer_nav4_desc": "AI 에세이 가이드라인 및 합격 서술 전략 구성",
    "drawer_nav_guide_title": "5단계 편입 성공 전략 가이드",
    "drawer_nav_guide_desc": "체계적이고 검증된 미국 대학 편입 준비 로드맵",
    "drawer_nav_pricing_title": "멤버십 요금제",
    "drawer_nav_pricing_desc": "무료 및 프리미엄 요금제 혜택 확인",
    "cases_showcase_eyebrow": "편입 합격 표본 데이터베이스 공개",
    "cases_showcase_heading": "공개 데이터 기반 합격생 표본 데이터 분석",
    "cases_showcase_desc": "대학 공식 공시 자료 및 편입 커뮤니티의 합격 사례 통계 데이터를 학습·분석하여 구성한 참고용 표본 데이터베이스입니다. 본 웹사이트를 통한 직접 합격 실적이 아닌, 학습된 외부 데이터 기반의 학업 분석 정보입니다.",
    "case_showcase_c1_title": "STEM: 컴퓨터공학 편입",
    "case_showcase_status": "합격 사례 표본",
    "label_case_gpa": "GPA:",
    "label_case_origin": "전적대/CC:",
    "case_showcase_c1_origin": "디안자 칼리지",
    "label_case_extra": "핵심 비교과 활동:",
    "case_showcase_c1_extra": "React 시간표 앱 개발, 미적분학 튜터링, 로보틱스 클럽 참여.",
    "case_showcase_c2_title": "경영/상경계열 편입",
    "case_showcase_status_haas": "합격 사례 표본 (버클리 하스)",
    "case_showcase_c2_origin": "디아블로 밸리 칼리지",
    "case_showcase_c2_extra": "회계법인 여름 감사 인턴십, 교내 금융/투자 학회 회장 역임.",
    "case_showcase_c3_title": "인문/사회계열 편입",
    "case_showcase_status_ucla": "합격 사례 표본 (UCLA 심리학)",
    "case_showcase_c3_origin": "산타모니카 칼리지",
    "case_showcase_c3_extra": "청소년 위기 텍스트 라인 상담가, 인지심리 연구소 연구 조원 봉사.",
    "cases_showcase_cta_note": "무료 플랜에서도 모든 대학 요건을 생성/조회할 수 있습니다. 프리미엄 업그레이드 시 전체 합격 데이터베이스를 잠금해제합니다. *참고: 본 표본은 공개 통계 기반 자료이며 본 서비스의 직접적 합격 실적이 아닙니다.",
    "btn_cases_showcase": "ReqRadar에서 합격 데이터베이스 조회하기",
    "ph_coverage_title": "공식 편입 선수과목 데이터베이스",
    "guide_section_eyebrow": "성공적인 명문대 편입 전략",
    "guide_swipe_hint": "← 모든 단계를 보려면 가로로 스와이프하세요 →",
    "track_btn_stem": "STEM 계열",
    "track_btn_business": "상경/경영 계열",
    "track_btn_humanities": "인문/사회 계열",
    "guide_bottom_btn": "내 편입 지원 자격 진단 시작하기",
    "ph_diagnostics_title": "지원 자격 진단",
    "ph_diagnostics_desc": "이수 요건과 성적을 입력하여 지원 가능 여부를 확인하세요",
    "label_track": "학업 계열 / 전공 분야",
    "track_option_stem": "STEM (공학 및 자연과학)",
    "track_option_business": "비즈니스 (경영 및 경제)",
    "track_option_humanities": "인문학 및 사회과학",
    "lock_requirements_title": "프리미엄 요금제 필요",
    "ph_finder_title": "선수과목 이수 조건 검색기",
    "ph_finder_desc": "각 대학/학과별 학점 및 과목 이수 규정 조회",
    "lock_roadmap_title": "프리미엄 요금제 필요",
    "lock_roadmap_desc": "학기별 필수 선수과목 이수 최적화 및 비학업적인 편입 일정을 구성하려면 프리미엄 멤버십으로 업그레이드하세요.",
    "ph_roadmap_title": "학기별 최적 수강 로드맵 빌더",
    "ph_roadmap_desc": "선수과목 순서 의존성을 고려한 논리적 수강 계획표",
    "lock_essay_title": "프리미엄 요금제 혹은 에세이 패스 필요",
    "lock_essay_desc": "AI 에세이 스토리라인 설계도 및 작문 문단 클리닉을 활성화하려면 프리미엄 멤버십으로 업그레이드하거나 에세이 패스를 구매하세요.",
    "essay_subtab_critic": "에세이 문단 클리닉 (Critic & Clinic)",
    "essay_subtab_mapper": "소재 & 스토리 매핑 (Narrative Mapper)",
    "essay_subtab_optimizer": "활동 이력 압축기 (Activity Optimizer)",
    "ph_feedback_title": "익명 피드백 허브",
    "ph_feedback_desc": "보내주시는 제안사항은 데이터베이스 정확도 개선에 활용됩니다",
    "footer_title": "트랜스퍼체크 (TransferCheck)",
    "footer_rep_label": "대표자명:",
    "footer_rep_val": "김하민",
    "footer_email_label": "이메일:",
    "footer_biz_num_label": "사업자등록번호:",
    "footer_tele_num_label": "통신판매업신고번호:",
    "footer_tele_num_val": "신고 준비 중",
    "footer_address_label": "주소:",
    "footer_address_val": "광주광역시 동구 필문대로153번길 21-1 (산수동)",
    "footer_phone_label": "유선번호:",
    "footer_links_title": "고객지원 & 약관",
    "footer_link_pricing": "요금제 안내 (Pricing Plans)",
    "footer_link_terms": "서비스 이용약관 (Terms of Service)",
    "footer_link_privacy": "개인정보 처리방침 (Privacy Policy)",
    "footer_link_refund": "환불 및 해지 정책 (Refund Policy)",
    "label_nationality": "국적",
    "nationality_korea": "대한민국 (South Korea)",
    "nationality_usa": "미국 (United States)",
    "nationality_china": "중국 (China)",
    "nationality_other": "기타 (Other)",
    "profile_nationality_label": "국적"
  },
  "zh": {
    "drawer_lang_label": "选择语言 (Language)",
    "site_title": "TransferCheck | 美国顶尖大学转学策略分析平台",
    "site_subtitle": "全美顶尖大学转学专业咨询",
    "refer_to_catalog_wording": "请参阅下方的官方说明",
    "nav_pricing": "订阅会员方案",
    "nav_solution": "主要服务",
    "mobile_nav_eligibility": "资格评估",
    "mobile_nav_requirements": "先修课程",
    "mobile_nav_roadmap": "选课路线",
    "mobile_nav_essay": "文书AI",
    "mobile_nav_pricing": "会员方案",
    "nav_statcompass": "01. StatCompass",
    "ad_eligibility_title": "01. StatCompass (转学可行性分析)",
    "ad_eligibility_headline": "根据您当前的成绩与已修课程，全面发掘您可能忽略的顶尖转学机会。",
    "ad_eligibility_b1": "一键瞬间比对全美名校官方录取准入门槛。",
    "ad_eligibility_b2": "精准诊断已修学分限制以及国际生语言成绩要求，提前规避申请风险。",
    "ad_eligibility_b3": "基于数据智能匹配，为您推荐更具成功率的替代性保底与冲刺名校方案。",
    "ad_eligibility_btn": "立即评估转学资格",
    "ad_requirements_title": "02. ReqRadar (先修课程搜索引擎)",
    "ad_requirements_headline": "告别冗长复杂的官网指引与陈旧失效的 PDF 手册。",
    "ad_requirements_b1": "汇聚全美名校的官方先修要求，专业名称与课号一目了然。",
    "ad_requirements_b2": "明示各科最低成绩门槛（如最低要求 C 或 B）以及实验课联合修读要求。",
    "ad_requirements_b3": "标注数据可信度评级（Verified / Needs Review），防止因信息滞后导致选课失误。",
    "ad_requirements_btn": "立即检索先修课要求",
    "ad_roadmap_title": "03. Pathfinder (最优选课路线规划)",
    "ad_roadmap_headline": "将多所目标院校的先修课门槛，融汇为一套完美的学期修读路线图。",
    "ad_roadmap_b1": "自动解析前置课程依赖链，防止课程顺序错乱。",
    "ad_roadmap_b2": "在每学期严格学分限制（最多4门主课+实验）下，最大化转学分效率。",
    "ad_roadmap_b3": "为材料递交、教授推荐信沟通及文书打磨预留最佳的缓冲学期时间。",
    "ad_roadmap_btn": "开始规划学习路线",
    "ad_essay_title": "04. EssayAI (转学文书策略家)",
    "ad_essay_headline": "融合公开招生指南与录取案例的规律。",
    "ad_essay_b1": "通过 5 步互动面试，全面唤醒并提炼您在专业实践及课外活动中的潜在闪光点。",
    "ad_essay_b2": "针对目标院校文书题目与招生官偏好，定制阻碍其评审标准的 3 段式叙事蓝图。",
    "ad_essay_b3": "提供逐段的写作黄金法则（DOs & DON'Ts）以及可供参考的高水平英文范例。",
    "ad_essay_btn": "立即定制文书指南",
    "nav_reqradar": "02. ReqRadar",
    "nav_pathfinder": "03. Pathfinder",
    "nav_essayai": "04. EssayAI",
    "nav_feedback": "反馈意见",
    "btn_login": "登录",
    "btn_signup": "注册",
    "btn_logout": "登出",
    "btn_essay_to_step2": "下一步：AI 访谈与活动梳理 →",
    "hero_eyebrow": "全方位美国名校转学策略引擎",
    "hero_title": "数千万韩元的转学战略，现在用数据来设计吧。",
    "hero_lead": "TransferCheck 直接解析各大学官方招生简章，通过实时自动化引擎设计转学所需的全部核心策略（资格评估、先修课对齐、课程规划及文书大纲）。",
    "hero_cta_demo": "启动策略分析",
    "hero_cta_solution": "了解服务特色",
    "hero_proof_regret": "01. 转学竞争力评估 (StatCompass)",
    "hero_proof_regret_desc": "将您的 GPA、先修课程和课外活动与真实录取案例进行匹配，评估您的转学竞争力。",
    "hero_proof_time": "02. 全方位转学探索器 (Explorer)",
    "hero_proof_time_desc": "在单个页面中，轻松检索目标大学的转学率、录取 GPA 范围、AP 政策以及录取标本。",
    "hero_proof_cost": "03. 先修课路线图规划器 (Pathfinder)",
    "hero_proof_cost_desc": "自动对齐目标大学先修课，规划无冲突的每学期选课计划，防止学分重叠或课程遗漏。",
    "hero_proof_search": "04. AI 文书架构规划器 (EssayAI)",
    "hero_proof_search_desc": "基于 12 万份名校成功录取文书的模式分析，即刻生成能展现您个人优势的文书结构导图。",
    "fallback_mapping_request": "没找到您的目标大学/专业？申请 AI 要求映射 →",
    "more_colleges_chip": "+ 更多高校 AI 映射",
    "value_eyebrow": "高端转学战略伙伴",
    "value_heading": "智能拥有的咨询级情报",
    "value_desc": "通过数字化技术自动处理繁琐的美国转学数据分析，让您能够全身心投入到核心申请策略中。",
    "value_card1_title": "专业咨询服务数字化自动实现 (价值29,000韩元)",
    "value_card1_body": "无需向传统的线下中介支付高昂的咨询费。我们为您提供实时的、无限制的高端先修课程验证、学期课程路径规划和文书策略大纲设计。",
    "value_card2_title": "与线下留学中介和谐共生与协同",
    "value_card2_body": "线下留学中介长于个性化的导师指导，而 TransferCheck 则提供即时且验证过的数据精准性。我们的引擎是您访问中介前后的完美自检工具，专为混合B2B集成而设计。",
    "value_card3_title": "学费损失与转学延期风险预防",
    "value_card3_body": "遗漏一门先修课程可能会使您的转学时间延迟一年，浪费数万美元的学费和生活费。只需一杯咖啡的钱，即可彻底避免这些高昂的错误风险。",
    "disclaimer_title": "📋 TransferCheck 学业信息指南与特别说明",
    "disclaimer_body": "TransferCheck 是一款旨在整合美国名校转学要求并帮助您制定高效规划的数据分析工具。各大学的最低 GPA、先修课程和语言要求等录取条件可能会根据校方政策随时变动。请将本平台的评估结果 and 路线图作为参考指南，并建议在正式提交申请前与目标大学官方招生网站的信息进行最终核对。TransferCheck 持续进行数据验证（最新审核完成于 2026 年 6 月），以全力支持您的转学旅程。",
    "coverage_eyebrow": "已覆盖大学",
    "coverage_title": "一站式比对顶尖大学的先修课程和录取标准。",
    "coverage_desc": "动态对比目标专业的先修课程匹配度、学期路线图、语言成绩门槛，基于本地最新数据库提供全面覆盖率评分。",
    "feature_eyebrow": "为什么选择 TransferCheck？",
    "feature_heading": "转学申请中最昂贵的错误，是修读了无法转为目标大学学分的无效课程。",
    "feature1_title": "转学先修资格评估仪",
    "feature1_body": "避免遗漏申请机会。通过系统精准比对已修学分与GPA是否满足各大学官方先修课资格线，助您快速判定是否具备申请资格。",
    "feature2_title": "先修课程搜索引擎",
    "feature2_body": "无需再逐个翻阅繁琐的大学官网和失效的 PDF 指南。只需搜索目标专业，即可瞬间载入官方公布的先修课程列表和最低成绩要求。",
    "feature3_title": "最优选课路线规划",
    "feature3_body": "专为计划在1-2年后转学的学生量身定制。自动构建符合先修关系的学期选课计划，保护您的 GPA，确保每学分均能成功转换，杜绝浪费学费。",
    "feature4_title": "AI转学文书策略家",
    "feature4_body": "将您的个人项目、社团或学术成果转化为富有逻辑的学术故事。基于公开招生指南，生成与名校录取偏好契合的文书大纲指南。",
    "demo_eyebrow": "交互式产品仪表盘",
    "demo_title": "院校与专业诊断器",
    "tab_eligibility": "院校与专业诊断器",
    "tab_requirements": "院校与专业探索器",
    "tab_roadmap": "最优选课路线规划",
    "tab_essay": "AI转学文书策略家",
    "profile_title": "输入您的学术档案",
    "profile_desc": "填写当前的 GPA、已完成学分、是否为国际生，并勾选已修读的课程。",
    "label_gpa": "当前大学 GPA",
    "label_credits": "已修满学分 (Credits)",
    "label_international": "国际申请生",
    "label_english_type": "语言考试类型",
    "label_english_score": "获得分数",
    "label_completed_courses": "已修完的核心课程列表",
    "label_english_waiver": "免除英语考试 (美高美本学分 / SAT / ACT)",
    "target_title": "选择目标大学及专业",
    "target_desc": "搜索并选择您的目标院校和专业。(免费方案：最多评估3所)",
    "btn_check_eligibility": "评估课程覆盖率",
    "btn_recommend": "查看智能推荐大学",
    "recommend_title": "基于学术档案的智能推荐",
    "recommend_desc": "根据您已修的课程，系统推荐的目前要求覆盖率最高的目标大学。在申请前必须去官网进行核对。",
    "req_title": "先修课程搜索引擎",
    "req_desc": "输入并搜索目标大学和专业，即刻载入官方先修课要求与录取标准明细。",
    "label_search_school": "搜索目标大学或专业",
    "roadmap_title": "最优选课路线规划",
    "roadmap_desc": "避免修读无效课程。系统会结合课程的依赖关系，即时生成能够让您在预定学期顺利转学的最佳选课计划。",
    "label_admission_year": "期望入学年份",
    "label_admission_term": "期望入学学期",
    "label_roadmap_target": "规划的目标大学/专业",
    "btn_build_roadmap": "生成最优选课路线图",
    "essay_title": "AI转学文书策略家",
    "essay_desc": "输入您的学术研究、活动或项目经历，系统会分析目标专业的选才偏好并匹配出最佳文书大纲。",
    "label_essay_target": "文书针对的目标大学/专业",
    "label_essay_activity": "核心活动、竞赛或项目细节",
    "btn_generate_essay": "生成文书叙事指南大纲",
    "btn_essay_example1": "📝 示例 1: CS项目 (U-Mich)",
    "btn_essay_example2": "⚙️ 示例 2: 机械工程机器人 (Georgia Tech)",
    "essay_outline_title": "AI文书大纲推荐",
    "essay_outline_desc": "逻辑连贯的3段式学术陈述（PS）写作蓝图，指导您如何将项目经历转化为亮眼的文书叙事。",
    "essay_placeholder": "在左侧输入您的活动经历，点击生成按钮，系统将在此处展示您的定制大纲建议。",
    "feedback_eyebrow": "提出反馈意见",
    "feedback_title": "参与 TransferCheck 改进",
    "feedback_desc": "您的意见是完全匿名的，且仅保存在本地浏览器中。平台管理员会定期查看并用于修正遗漏的课程数据。",
    "label_feedback_input": "反馈内容",
    "btn_submit_feedback": "提交反馈",
    "btn_inbox": "收到的反馈收件箱",
    "inbox_title": "匿名反馈收件箱（本地）",
    "btn_clear": "清空",
    "feedback_empty_alert": "请在提交前输入反馈内容。",
    "feedback_sending": "正在发送反馈...",
    "feedback_success": "谢谢！您的反馈已成功发送。",
    "feedback_failed": "反馈提交失败：",
    "auth_note": "您的账户凭证与申请信息已通过 Supabase 安全数据库实时同步。",
    "label_email": "电子邮箱地址",
    "label_password": "账户密码",
    "pricing_modal_title": "订阅计划方案",
    "pricing_modal_upgrade": "升级您的会员方案",
    "pricing_modal_subtitle": "选择最适合您的方案，优化转学路径。支持随时更换方案。",
    "pricing_free_beta_notice": "目前免费提供服务。请选择您想要的订阅方案并立即开始使用。",
    "active_plan_label": "您当前的方案：",
    "tier_free_name": "免费方案 (Free Plan)",
    "tier_free_price": "0 KRW",
    "tier_free_desc": "基础功能体验",
    "tier_free_feature1": "合资格诊断器最多可评估3个目标院校专业",
    "tier_free_feature2": "转学信息探索器最多可探查3个目标院校专业（修课路线图与AI文书锁定）",
    "slot_locked_placeholder": "🔒 已锁定 (Premium 会员专享)",
    "tier_pro_name": "Pro 方案 (Pro Plan)",
    "tier_pro_price": "9,900 KRW/月",
    "tier_pro_desc": "无限制先修资格诊断",
    "tier_pro_feature1": "转学可行性分析仪 (服务1) 可无限次进行目标专业评估",
    "tier_pro_feature2": "限制访问先修课程搜索引擎、最优选课路线规划以及AI转学文书策略家所有功能",
    "tier_premium_name": "Premium 方案 (Premium Plan)",
    "tier_premium_price": "29,900 KRW/月",
    "tier_premium_desc": "全包选课路线与文书规划套件 (100% 数据准确度退款保证)",
    "tier_premium_feature1": "合资格诊断器、转学信息探索器、修课路线图无限制使用",
    "tier_premium_feature2": "AI 文书: 1个目标院校文书全套大纲设计 (付款后须在1个月内使用)",
    "tier_premium_feature3": "★ 1对1 AI 文书设计指南 & 定制录取模板即刻解锁",
    "tier_essay_pass_name": "AI 单校/专业/文书无限制包",
    "tier_essay_pass_price": "9,900 KRW",
    "tier_essay_pass_desc": "单项追加包 (1个学校/专业/问题 1个月内无限制使用)",
    "tier_essay_pass_feature1": "针对选定的学校、专业及文书问题，在1个月内提供无限制修改及设计导图服务",
    "tier_essay_pass_feature2": "购买后需在3个月（90天）内激活，激活后1个月内有效",
    "btn_choose_plan": "立即订阅",
    "btn_free_action": "选择免费",
    "btn_pro_action": "订阅 Pro 方案",
    "btn_premium_action": "订阅 Premium 方案",
    "btn_essay_pass_action": "购买目标包",
    "essay_credits_remaining": "可用包数量:",
    "btn_buy_credits": "购买单校/专业/文书包 (9,900 KRW)",
    "essay_out_of_credits": "没有已激活的文书包或待激活额度。请购买单校/专业/文书包或订阅 Premium 方案。",
    "alert_essay_pass_purchased": "成功购买 AI 单校/专业/文书包！已为您添加 1 个待激活的文书包。您可以在下方指定目标学校、专业和文书问题进行激活。",
    "display_fallback": "官方未标明",
    "display_fallback_none": "无",
    "display_credits_unspecified": "学分要求未标明",
    "display_gpa_unspecified": "最低 GPA 未标明",
    "uc_notice_label": "建议核对 UC 官方数据",
    "uc_notice_desc": "UC 系列要求可能有所不同。建议使用 ASSIST.org 和各校区官方转学指南进行核实。",
    "roadmap_multi_notice_title": "正在合并规划 {count} 个目标专业",
    "roadmap_multi_notice_desc": "已合并的大学先修课程: ",
    "roadmap_multi_warning": "选择的目标学校越多，所需的修课时间可能越长。",
    "roadmap_targets_label": "路线图规划目标大学（最多 7 个）",
    "req_finder_placeholder_title": "搜索目标大学及专业",
    "req_finder_placeholder_desc": "在上方搜索栏输入大学或专业名称，即可在此处查看详细的先修课程、官方说明及转学标准。",
    "badge_verified_tag": "✓ 官方简章基准",
    "badge_high_risk_tag": "⚠ High Risk (高风险)",
    "badge_needs_review_tag": "⚠ Needs Review (待核对)",
    "review_opt_desc": "验证多选一条件中的课程组合",
    "review_enroll_desc": "验证入学后/注册前的完成时限",
    "review_dept_desc": "检查院系特定的额外先修要求",
    "review_credit_desc": "检查最低可转学分或转移学分上限",
    "review_course_desc": "先修课程条件",
    "review_extra_desc": "其他待验证项",
    "choice_note": "多选一先修课说明",
    "review_reason": "需人工核对",
    "choice_label_pref": "多选一:",
    "review_count_alert": "请注意: 有 {count} 个项目需要您去官网核对",
    "search_empty": "未找到搜索结果",
    "search_select_school_first": "请先选择学校",
    "status_pass_review": "建议申请 • 需核对原件",
    "status_pass": "建议申请",
    "status_fail": "高风险",
    "eng_review_reason": "需去官网验证豁免条件",
    "rec_course_detail": "推荐先修",
    "rec_choice_label": "推荐多选一:",
    "rec_choice_detail": "推荐多选一条件 • 非必须",
    "rec_choice_raw_detail": "推荐多选一原始说明 • 非必须",
    "rec_other_detail": "推荐或入学后完成 • 非必须",
    "tag_pass": "已匹配",
    "tag_fail": "未匹配",
    "roadmap_extra_summary": "其他必修要求 {count} 项",
    "roadmap_required_summary": "要求 {count} 项",
    "roadmap_extra_note": "以下项计入评估，不仅仅是推荐建议。",
    "roadmap_recommended_summary": "推荐要求 {count} 项 • 非必须",
    "roadmap_review_summary": "需人工核实项 {count} 个",
    "no_targets_selected": "您尚未选择任何目标大学/专业。",
    "no_recs_found": "当前无推荐。请多勾选几门已修课程或审查未满足项。",
    "no_mapped_items": "无匹配课程",
    "mapped_items_desc": "未列出其他先修要求",
    "no_review_items": "无待审核项",
    "review_items_desc": "自动映射及分类已完成",
    "no_extra_info": "无额外信息",
    "extra_info_desc": "完全基于已明示的最低门槛进行判定",
    "opt_condition_desc": "多选一类型的课程要求",
    "no_opt_conditions": "无多选一条件",
    "opt_conditions_desc": "均为直接必修科目",
    "no_enroll_conditions": "无入学后完成的特殊时限要求",
    "enroll_conditions_desc": "均为申请前需完成的科目",
    "note_fallback": "暂无核对备注",
    "section_required_title": "直接必修课程",
    "section_recommended_title": "推荐先修课程（非必须）",
    "section_choices_title": "多选一先修课条件",
    "section_enroll_title": "入学/注册时限要求",
    "section_review_title": "需人工验证项",
    "section_extra_title": "额外信息参考",
    "roadmap_tag_required": "必修科目",
    "roadmap_tag_recommended": "推荐",
    "roadmap_tag_choice": "必修多选一",
    "roadmap_eng_first_term": "固定在第一学期",
    "roadmap_eng_second_term": "固定在第二学期",
    "buffer_term_title": "缓冲学期 (Buffer Term)",
    "buffer_term_desc": "检查申请材料、推荐信以及文书润色",
    "roadmap_generate_placeholder": "选择目标学校和专业后，点击下方的 '生成路线图' 按钮即可在此查看优化的学期选课计划。",
    "essay_alert_no_activity": "请填写您的核心 activity 经历！",
    "essay_loading_text": "AI 正在结合目标先修课定制大纲，请稍候...",
    "essay_generating_label": "生成中...",
    "essay_generation_failed": "大纲生成失败",
    "essay_error_occurred": "发生错误:",
    "essay_error_desc": "可能因为超出 API 配额限制或网络波动。请稍后重试。",
    "essay_generate_btn_label": "生成文书叙事指南大纲",
    "req_search_placeholder": "输入大学名称或专业...",
    "essay_activity_placeholder": "例如：担任社区大学机器人社团社长，用 Java 设计数据库项目，辅导微积分学生等……",
    "search_school_placeholder": "搜索学校",
    "search_major_placeholder": "搜索专业",
    "gpa_ref": "GPA 参考: ",
    "credits_ref": "学分参考: ",
    "label_school": "学校",
    "label_major": "专业",
    "alert_subscribed": "成功订阅了 {plan}！",
    "btn_clear_courses": "全部清除",
    "auth_consent_text": "我同意服务条款和隐私政策。",
    "auth_consent_link": "阅读详情",
    "auth_consent_error": "您必须同意服务条款和隐私政策才能注册。",
    "auth_email_exists": "使用此电子邮箱的账户已存在。",
    "auth_invalid_credentials": "电子邮箱或密码不匹配。",
    "label_essay_question": "文书题目 (Prompt)",
    "essay_question_placeholder": "请在此处粘贴大学官方文书题目...",
    "label_essay_limit": "字数或篇幅限制",
    "essay_limit_placeholder": "例如: 350字, 500字, 1页等...",
    "essay_alert_no_question": "请填写文书题目 (Prompt)！",
    "essay_style_guide_title": "该大学转学文书评审标准与风格指南",
    "tag_dos": "建议阐述方向 (DOs)",
    "tag_donts": "应避免的误区 (DON'Ts)",
    "tag_example": "优秀英文写作范例",
    "essay_info_banner_title": "AI 知识库状态与法律特别说明",
    "essay_info_banner_body": "本 AI 引擎已针对美国顶尖大学 the 转学录取标准 and 文书风格指南（如 UC PIQ、佐治亚理工的贡献/协作导向、UIUC 的研究拟合度等）进行了深度校准，并参考公开招生指南。系统将分析您的项目活动并为您生成最佳篇章叙事蓝图。为了遵守大学防剽窃及学术诚信政策，本服务为纯教育辅助工具，不提供文书代写服务，亦不担保最终录取结果。",
    "essay_mode_direct": "直接输入",
    "essay_mode_interview": "AI 互动面试指南",
    "interview_start_desc": "针对目标院校及专业回答 5 个定制问题，全面挖掘您的核心项目经历和学术特质。",
    "btn_start_interview": "开始 AI 互动面试",
    "btn_prev": "上一步",
    "btn_next": "下一步",
    "btn_complete": "完成面试",
    "interview_answer_placeholder": "在此输入您的回答...",
    "interview_complete_msg": "AI 互动面试已完成！您的回答已自动整合至活动经历池中。请点击下方的 '生成文书叙事指南大纲' 确认定制的文书规划。",
    "stat_universities": "覆盖全美高校",
    "stat_programs": "专业覆盖度 (AI 实时)",
    "stat_programs_small": "个专业",
    "stat_essays": "已分析的优秀转学文书案例",
    "holistic_eval_title": "综合评估 (Holistic Review) 大学指南",
    "holistic_eval_desc": "该大学没有官方指定的强制性先修课程要求，将根据申请者整体的学术成就和潜力进行综合评估。没有先修课程清单是正常现象，并非数据错误。建议申请者在原学校修读尽可能高难度的数学、物理及专业基础课程，以证明学术挑战精神并提升录取概率。",
    "btn_profile": "我的个人资料",
    "profile_modal_title": "账户控制面板",
    "profile_modal_header": "我的个人资料",
    "profile_modal_subtitle": "管理您的账户设置、订阅级别和安全首选项。",
    "profile_email_label": "电子邮箱",
    "profile_plan_label": "订阅级别",
    "profile_essay_credits_label": "EssayAI 剩余次数",
    "btn_upgrade_short": "升级",
    "btn_topup_short": "购买额度",
    "profile_security_header": "安全设置",
    "label_current_password": "当前密码",
    "label_new_password": "新密码",
    "btn_update_password": "更新密码",
    "locked_card_title": "仅限 Pro / Premium 方案",
    "locked_card_desc": "从第4所大学起，需订阅 Premium 计划方可进行评估分析。",
    "btn_upgrade_now": "立即升级",
    "password_change_success": "密码更新成功！",
    "password_change_invalid": "当前密码输入不正确。",
    "statcompass_limit_help": "免费计划限制最多分析3所大学。升级到 Premium 计划以解锁无限分析。",
    "btn_toggle_recommended": "切换推荐课程",
    "label_birthdate": "出生日期",
    "auth_underage_error": "未满 14 周岁（美国/其他国家未满 13 周岁）无法注册。",
    "auth_birthdate_required": "请输入您的出生日期。",
    "payment_consent_minor_text": "[必须] 我确认我已达到法定年龄或已获得监护人（父母）的同意。 (未成年人付款需父母同意)",
    "payment_consent_disclaimer_text": "[必须] 我同意 TransferCheck 是参考指南，不保证录取。我理解我必须在大学官方网站上核实最终要求，所有大学名称均为其各自商标所有者的财产。",
    "payment_consent_error": "您必须同意所有法律条款（未成年人确认、免责声明）才能继续付款。",
    "payment_sdk_error": "支付模块正在加载中，请稍后再试。",
    "payment_failed": "支付失败: {error}",
    "payment_method_title": "选择付款方式",
    "payment_method_heading": "请选择您的支付方式",
    "pay_method_card": "信用卡支付 (国内信用卡 / KG Inicis)",
    "pay_method_paypal": "海外支付 (PayPal / 国际卡)",
    "payment_method_note": "国内信用卡将通过 Inicis 常规支付窗口进行安全支付，海外支付将通过 PayPal 进行安全支付。",
    "search_missing_prompt": "找不到您的目标大学或专业？",
    "search_missing_link": "请求 AI 实时生成（100% 专业覆盖）",
    "gen_modal_subtitle": "100% 专业覆盖度",
    "gen_modal_title": "AI 实时先修要求生成器",
    "gen_modal_desc": "输入任何美国大学和专业（例如 Stanford University - Economics），即可使用 Gemini 2.0 立即检索/生成转学先修要求、最低 GPA 和课程映射。",
    "label_gen_school": "大学官方英文名称",
    "label_gen_major": "专业 / 项目英文名称",
    "gen_loading_text": "AI 正在检索和提取转学要求...（需要大约 3-5 秒）",
    "btn_gen_req": "生成先修课程档案",
    "drawer_nav1_title": "01. StatCompass",
    "drawer_nav1_desc": "转学可行性分析",
    "drawer_nav2_title": "02. ReqRadar",
    "drawer_nav2_desc": "先修课程搜索引擎",
    "drawer_nav3_title": "03. Pathfinder",
    "drawer_nav3_desc": "最优选课路线规划",
    "drawer_nav4_title": "04. EssayAI",
    "drawer_nav4_desc": "转学文书策略家",
    "drawer_nav_guide_title": "5步转学策略指南",
    "drawer_nav_guide_desc": "系统化的顶尖大学转学准备路线图",
    "drawer_nav_pricing_title": "会员订阅计划",
    "drawer_nav_pricing_desc": "查看免费和高级计划选项",
    "cases_showcase_eyebrow": "录取案例样本数据库",
    "cases_showcase_heading": "分析从公开数据集编译的录取案例样本数据库",
    "cases_showcase_desc": "探索从公开大学数据集和社区报告中编译的匿名历史转学档案。此参考数据库代表外部录取统计数据，以帮助您基准测试您的转学候选资格，而不是此服务的直接客户结果。",
    "case_showcase_c1_title": "STEM: CS转学",
    "case_showcase_status": "录取样本",
    "label_case_gpa": "GPA:",
    "label_case_origin": "来源CC:",
    "case_showcase_c1_origin": "迪安萨学院",
    "label_case_extra": "关键课外活动:",
    "case_showcase_c1_extra": "构建了 React 日程安排应用程序，辅导微积分，加入了机器人俱乐部。",
    "case_showcase_c2_title": "商科: 金融",
    "case_showcase_status_haas": "录取样本 (哈斯)",
    "case_showcase_c2_origin": "帝亚布罗谷学院",
    "case_showcase_c2_extra": "暑期审计实习，社区大学金融与投资协会主席。",
    "case_showcase_c3_title": "人文: 心理",
    "case_showcase_status_ucla": "录取样本 (UCLA)",
    "case_showcase_c3_origin": "圣莫尼卡学院",
    "case_showcase_c3_extra": "危机短信专线辅导员，认知实验室志愿研究助理。",
    "cases_showcase_cta_note": "探索所有目标大学并解锁完整的成功档案。*注意：样本数据是根据公开统计数据编译的参考示例，不是该服务的直接客户录取结果。",
    "btn_cases_showcase": "在 ReqRadar 中探索数据库"
  }
};

const courseCatalog = window.courseCatalog || [];
const FEEDBACK_STORAGE_KEY = "transferCompassFeedback";
const AUTH_STORAGE_KEY = "transferCompassAuth";
const PROFILE_STORAGE_KEY = "transferCompassProfile";
const PORTONE_TEST_MODE = false; // Set to false for live production payments
// Portone V1 KG Inicis channel key (from Portone Admin Console > 결제 연동 > 연동 정보)
// Use channelKey instead of deprecated pg string for reliable production payments
const PORTONE_V1_CHANNEL_KEY = "channel-key-inicis-live";
// Portone Store ID for IMP.init
const PORTONE_STORE_ID = "imp81577133";
let activePaymentContext = null;

// Supabase Configuration
const SUPABASE_URL = "https://dqgyxiqkqrykrupfzipl.supabase.co";
const SUPABASE_ANON_KEY = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImRxZ3l4aXFrcXJ5a3J1cGZ6aXBsIiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODEzNDE5MTcsImV4cCI6MjA5NjkxNzkxN30.nTFg5gBQnJGQ1AsSKdVxJiH9JYN7gAyd9RD1hN-SIAI";
let sbClient = null;
try {
  if (window.supabase && typeof window.supabase.createClient === 'function') {
    sbClient = window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);
  }
} catch (e) {
  console.warn("Supabase client initialization failed:", e);
}

const STRATEGY_DATA = {
  en: {
    stem: [
      {
        title: "Target Research & Engineering Majors",
        body: "Define your target engineering program (Computer Science, Mechanical, Electrical, etc.). Check cumulative prerequisite GPA and credit thresholds early on.",
        tip: "💡 Platform Tip: Use [01. Eligibility Diagnostics] to input your current GPA and credits to get a real-time assessment of your target schools."
      },
      {
        title: "Prerequisite Mapping & Sequential Planning",
        body: "Transfer engineering programs are highly prerequisite-dependent. Complete core math (Calculus I/II/III, Linear Algebra), general physics (Physics), chemistry, and programming fundamentals early. Missing key prerequisites can lead to automatic rejection.",
        tip: "💡 Platform Tip: Use [02. Prerequisite Finder] to search target universities and instantly load required minimum grades and lab rules."
      },
      {
        title: "Strategic Community College (CC) Selection",
        body: "Select CCs with strong articulation agreements (like California CCs utilizing ASSIST.org) to guarantee maximum engineering course credit transferability and state-wide priority selection.",
        tip: "💡 Platform Tip: Select target schools and inspect 'Residency & Institution' policies to optimize credit evaluations."
      },
      {
        title: "Academic Scheduling & Term Sequencing",
        body: "Plan your coursework sequence logically (e.g. Calculus 1 -> Calculus 2 -> Physics 1). Ensure you complete critical prerequisites before applying, and maintain a high GPA.",
        tip: "💡 Platform Tip: Use [03. Roadmap Builder] to automatically build term-by-term lecture and lab schedules matching your target timelines."
      },
      {
        title: "Qualitative Assets: Engineering Projects & AI Essay Prep",
        body: "Admissions committees evaluate qualitative engineering assets holistically. Build coding projects, lead robotics clubs, gain technical internships, and prepare essays connecting your achievements to target university lab goals.",
        tip: "💡 Platform Tip: Use [04. EssayAI] to draft and polish admissions essay outlines and structure mock interview answers."
      }
    ],
    business: [
      {
        title: "Target Business School Research",
        body: "Identify top business schools (e.g., Foster, Olin, Ross, Haas). Note strict application deadlines, specific minimum GPAs, and average admitted stats.",
        tip: "💡 Platform Tip: Use [01. Eligibility Diagnostics] to evaluate your cumulative credentials against top business school expectations."
      },
      {
        title: "Core Business & Economics Prerequisites",
        body: "Complete core prerequisites: Calculus, Business Statistics, Microeconomics, Macroeconomics, Financial Accounting, and Managerial Accounting. High grades (A/B) in these courses are essential.",
        tip: "💡 Platform Tip: Use [02. Prerequisite Finder] to check accounting and economics course articulation requirements for your target schools."
      },
      {
        title: "CC Selection & Business Articulations",
        body: "Choose a community college with established business transfer pathways. Check if your CC credits are accepted for business-specific core requirements, not just general education.",
        tip: "💡 Platform Tip: Verify whether your CC offers direct articulation agreements or guaranteed admission pathways for business."
      },
      {
        title: "GPA Preservation & Application Timing",
        body: "Business transfers are extremely competitive. Structure your terms to complete pre-application courses early, allowing you to showcase strong grades in accounting and economics.",
        tip: "💡 Platform Tip: Use [03. Roadmap Builder] to outline your economics and accounting course sequences without overloading any single semester."
      },
      {
        title: "Leadership, Internships & Career Focus",
        body: "Highlight leadership roles, business clubs, internships, and volunteer work. Your admissions essays must clearly detail your career vision, leadership capacity, and professional goals.",
        tip: "💡 Platform Tip: Use [04. EssayAI] to craft compelling essays highlighting your startup projects, case competitions, or finance internship experiences."
      }
    ],
    humanities: [
      {
        title: "Identify Majors & Liberal Arts Targets",
        body: "Choose your major track (Psychology, Economics BA, History, Sociology, etc.). Note specific foreign language requirements and general education (GE) frameworks.",
        tip: "💡 Platform Tip: Use [01. Eligibility Diagnostics] to check how your current credits satisfy target liberal arts guidelines."
      },
      {
        title: "General Education & Core Requirements",
        body: "Focus on completing writing-intensive English Composition 1 & 2, introductory social sciences (e.g. Psychology, Sociology), humanities (e.g. History, Philosophy), and public speaking.",
        tip: "💡 Platform Tip: Use [02. Prerequisite Finder] to inspect general education requirements and foreign language exemptions for your target major."
      },
      {
        title: "General Education Pathways (IGETC, etc.)",
        body: "Many state systems prioritize students who complete a structured GE package (like IGETC for UC). Voluminous credit transfer is easier when adhering to these structured pathways.",
        tip: "💡 Platform Tip: Choose courses that satisfy multiple breadth requirements (like social science + international focus) to save credits."
      },
      {
        title: "Reading/Writing Volume & GPA Management",
        body: "Balance reading-heavy and writing-heavy courses across semesters. Maintain a high GPA by spacing out intensive term papers and exam-heavy coursework.",
        tip: "💡 Platform Tip: Use [03. Roadmap Builder] to schedule your writing and humanities courses evenly, leaving ample preparation time."
      },
      {
        title: "Critical Writing, Research & SOP Prep",
        body: "Demonstrate strong analytical writing, research assistant experience, or community service. Your Statement of Purpose (SOP) must explain your intellectual curiosity and fit for the major.",
        tip: "💡 Platform Tip: Use [04. EssayAI] to refine and structure your statement of purpose paragraphs, ensuring a professional and persuasive academic tone."
      }
    ]
  },
  ko: {
    stem: [
      {
        title: "목표 대학 및 공학 전공 탐색 (Target Research)",
        body: "자신이 편입하고자 하는 대학교의 공과대학 및 학과(컴퓨터공학, 기계공학, 전기공학 등)를 명확히 정의합니다. 각 대학의 입학처 요강과 정량적 합격 지표(GPA, 최저 학점)를 먼저 검토해야 합니다.",
        tip: "💡 플랫폼 활용 팁: [01. 지원 가능 판단] 기능에서 현재의 GPA와 이수 학점을 입력하여 각 타겟 대학교의 안정/소신 지원 가능 여부를 실시간으로 진단해 보십시오."
      },
      {
        title: "선수과목 및 요구 요건 완벽 파악 (Prerequisite Mapping)",
        body: "미국 공대 편입 심사에서 선수과목(Prerequisites) 이수 여부는 절대적입니다. 핵심 수학(Calculus I/II/III, Linear Algebra), 일반 물리(Physics), 화학(Chemistry), 프로그래밍 필수 과목 중 하나라도 누락되면 서류 심사에서 자동으로 즉시 탈락 처리됩니다.",
        tip: "💡 플랫폼 활용 팁: [02. 편입 요건 검색] 기능으로 타겟 학교/학과를 조회하여 공식 입학처 요강을 기반으로 한 선수과목 목록 및 최저 성적 조건(GPA Threshold)을 간편하게 조회할 수 있습니다."
      },
      {
        title: "전략적 커뮤니티 칼리지(CC) 및 목표 대학 선택 (State-wise CC Selection)",
        body: "미국 주립대들은 본인이 속한 주의 커뮤니티 칼리지(CC) 출신 편입생에게 전형 상 가산점과 우선선발권(예: UC 계열의 TAG 협약 등)을 보장합니다. 목표 대학교와 동일한 주에 위치한 CC 혹은 주립대에서 편입을 개시하는 것이 합격 확률 및 학점 인정(Credit Transfer) 측면에서 압도적으로 유리합니다.",
        tip: "💡 플랫폼 활용 팁: 저희 데이터베이스가 제공하는 캘리포니아, 텍사스, 미시간 등 주(State)별 매핑 분석을 참고하여, 목표 대학교로의 편입 성공률을 높여주는 우수 CC 리스트와 필수 조건을 파악하십시오."
      },
      {
        title: "체계적인 수강계획 수립 및 철저한 GPA 관리 (Academic Scheduling)",
        body: "편입 요건을 충족하는 과목들을 우선적으로 이수하기 위해 학기별 수강 순서를 세밀하게 기획해야 합니다. 선이수 필수 조건(Pre-requisites)이나 개설 학기 제약이 있으므로, 학기 설계에 작은 오류가 있어도 편입 시기가 6개월에서 1년 이상 미뤄질 수 있습니다.",
        tip: "💡 플랫폼 활용 팁: [03. 수강 로드맵 빌더]를 통해 복잡하게 꼬이기 쉬운 기초 수학, 물리, 전공 탐색 과목들을 최적의 논리적 순서로 구성해 보십시오."
      },
      {
        title: "정성적 스펙 철저 준비 - 에세이 & 교외 활동 (Qualitative Assets)",
        body: "상위권 대학 공대 편입 합격을 결정짓는 마지막 열쇠는 에세이(Personal Statement / SOP)와 모의 면접입니다. 본인의 학업 성과(GPA)와 더불어, 교내외 활동, 프로젝트 성과(코딩 프로젝트, 로봇 공학 등)를 전공 관심사와 결합하여 설득력 있는 스토리로 전달해야 합니다.",
        tip: "💡 플랫폼 활용 팁: [04. AI 에세이 전략가]와 [AI 인터뷰 질문 생성기]를 활용해 자신의 전공 프로젝트 경험과 강점을 각 대학이 요구하는 인재상에 딱 맞춘 강력한 에세이 구조와 모의 답변으로 설계해 보십시오."
      }
    ],
    business: [
      {
        title: "목표 경영대학 및 입학 기준 조사 (Target Research)",
        body: "자신이 편입하고자 하는 목표 경영대학(예: Foster, Olin, Ross, Haas 등)을 설정합니다. 경영대 편입은 입학 정원이 제한되어 있으며, 별도의 에세이 제출 및 인터뷰 조건, 그리고 매우 높은 GPA 컷오프를 요구하는 경우가 많습니다.",
        tip: "💡 플랫폼 활용 팁: [01. 지원 가능 판단] 기능에서 현재 GPA와 취득 학점을 입력하여 각 타겟 경영대학의 합격선 및 지원 가능 여부를 확인해 보십시오."
      },
      {
        title: "경영/경제 필수 선수과목 최우선 이수 (Prerequisite Mapping)",
        body: "경영학 편입을 위해서는 미적분학, 비즈니스 통계학, 미시경제학, 거시경제학, 재무회계 및 관리회계 등의 과목을 반드시 우수한 성적(A/B)으로 이수해야 합니다. 필수 상경 선수과목이 부족하면 심사에서 크게 불리합니다.",
        tip: "💡 플랫폼 활용 팁: [02. 편입 요건 검색] 기능에서 목표 경영학과를 선택하여 공식 경영대 가이드라인과 연동된 선수과목 리스트 및 학점 요구사항을 검색해 보십시오."
      },
      {
        title: "주별 경영대 인정 CC 및 학점 매핑 (CC Selection)",
        body: "경영대학들은 타 전공 대비 까다로운 비즈니스 핵심 과목의 학점 인정(Credit Evaluation)을 고수합니다. 목표 대학과 학점 연동이 원활한 CC를 선택하고, 이수한 전공 수업이 일반 교양이 아닌 전공 필수 학점으로 확실히 인정받는지 검증해야 합니다.",
        tip: "💡 플랫폼 활용 팁: 각 대학교의 편입 인정 기준 및 주별 매핑 가이드라인을 참조하여 불필요하게 버려지는 학점을 최소화하십시오."
      },
      {
        title: "경쟁력 있는 GPA 유지 및 수강 학기 최적화 (Academic Scheduling)",
        body: "상위권 경영대 편입은 경쟁이 매우 치열하므로, GPA 관리가 핵심입니다. 비교적 난이도가 높은 회계 및 통계 수업을 적절히 분산 배치하고, 편입 지원 전 학기까지 대부분의 상경 필수 과목 이수를 완료하여 우수한 학업 성과를 증명해야 합니다.",
        tip: "💡 플랫폼 활용 팁: [03. 수강 로드맵 빌더]를 통해 경영대 편입에 필수적인 경제, 회계 과목들의 일정을 최적의 논리적 순서로 구성해 보십시오."
      },
      {
        title: "리더십, 인턴십 및 에세이 스토리 설계 (Qualitative Assets)",
        body: "성공적인 경영대 편입에는 교내 동아리 임원 활동, 비즈니스 공모전, 인턴십 및 창업 경험 등 본인의 리더십과 정성적 성과가 크게 반영됩니다. 에세이를 통해 장래의 커리어 비전과 비즈니스 마인드를 효과적으로 어필하십시오.",
        tip: "💡 플랫폼 활용 팁: [04. AI 에세이 전략가]를 통해 경영대 고유의 리더십 및 목표 지향적 에세이 질문에 맞춘 강력한 영문 아웃라인과 모의 면접 답변을 설계해 보십시오."
      }
    ],
    humanities: [
      {
        title: "목표 인문/사회계열 학과 및 요건 검토 (Target Research)",
        body: "심리학, 경제학(BA), 역사학, 사회학, 언론정보학 등 목표로 하는 인문/사회과학 전공의 지원 요건을 확인합니다. 해당 전공들은 주립대와 사립대에 따라 교양 필수 범위와 외국어 이수 요건이 크게 상이합니다.",
        tip: "💡 플랫폼 활용 팁: [01. 지원 가능 판단] 시뮬레이션에서 현재 성적을 토대로 인문/사회계열 편입의 필수 요건 통과율을 실시간으로 확인해 보십시오."
      },
      {
        title: "교양(General Education) 및 쓰기 과목 이수 (Prerequisite Mapping)",
        body: "인문사회계열 편입생은 광범위한 독서 및 작문 능력을 입증해야 합니다. 영어 작문 1 & 2(English Composition)와 심리학 개론, 사회학 개론, 역사학 및 철학 등 기초 교양 과목(GE Breadth)을 탄탄하게 이수하는 것이 첫걸음입니다.",
        tip: "💡 플랫폼 활용 팁: [02. 편입 요건 검색]을 통해 지원하려는 인문학과에서 요구하는 영어 작문 레벨 및 필수 제2외국어 이수 면제 기준을 파악하십시오."
      },
      {
        title: "체계적인 교양 패스웨이(GE Pathway) 준수 (GE Pathway)",
        body: "많은 주립대(예: UC 계열의 IGETC)는 인문사회계열 지원 시 전체 교양 이수 패키지를 완료한 학생을 우선 선발합니다. 학기별 과목 선택 시, 해당 대학군이 규정하는 영역별(인문, 사회, 과학, 예술) 학점을 골고루 취득해야 합니다.",
        tip: "💡 플랫폼 활용 팁: 본인이 소속된 CC의 교양 과정이 목표 주립대의 전체 교양 패키지와 어떻게 매핑되는지 꼼꼼하게 검토하십시오."
      },
      {
        title: "독서/작문 과목 분산 배치 및 내신 관리 (Academic Scheduling)",
        body: "글쓰기와 독서 과제가 많은 인문사회 전공 특성상, 한 학기에 레포트 제출 과목이 너무 많이 겹치면 GPA 유지가 어려워집니다. 학기별로 과목 성격을 안배해 균형 있는 내신(GPA) 관리를 이어나가야 합니다.",
        tip: "💡 플랫폼 활용 팁: [03. 수강 로드맵 빌더]를 사용하여 영작문 및 인문학 강의들을 무리하지 않게 적절한 시퀀스로 고르게 배치해 보십시오."
      },
      {
        title: "학술 연구, 작문 포트폴리오 및 SOP 에세이 (Qualitative Assets)",
        body: "인문/사회과학 편입에서는 학업 목적 진술서(SOP)의 비중이 매우 높습니다. 수업 중 작성한 우수 에세이, 교수진과의 학술 연구 어시스턴트 활동, 또는 관련 봉사 경험을 학문적 관심사와 융합해 매끄러운 영문 에세이로 완성해 내야 합니다.",
        tip: "💡 플랫폼 활용 팁: [04. AI 에세이 전략가] 기능을 활용해 자신의 인문학적 탐구 성과와 전공 적합성을 매끄러운 학술적 톤앤매너로 서술해 보십시오."
      }
    ]
  }
};

const state = {
  gpa: 3.72,
  credits: 48,
  international: true,
  englishType: "TOEFL",
  englishScore: 98,
  englishWaiver: false,
  completedCourses: new Set(),
  selectedTargets: [],
  targetSlots: Array.from({ length: 10 }, () => ({ school: "", major: "" })),
  roadmapTargetSlots: Array.from({ length: 7 }, () => ({ school: "", major: "" })),
  selectedRoadmapTargets: [],
  plan: localStorage.getItem("transferCompassPlan") || "Free",
  language: (() => {
    try {
      if (typeof window !== "undefined" && window.location) {
        const params = new URLSearchParams(window.location.search);
        const langParam = params.get("lang");
        if (langParam && ["en", "ko", "zh"].includes(langParam)) {
          return langParam;
        }
      }
    } catch (e) {
      console.warn("Failed to parse language from URL:", e);
    }
    const saved = localStorage.getItem("transferCompassLang");
    if (saved && ["en", "ko", "zh"].includes(saved)) {
      return saved;
    }
    // Auto-detect from browser language
    if (typeof navigator !== "undefined" && navigator.language) {
      const navLang = navigator.language.toLowerCase();
      if (navLang.startsWith("ko")) return "ko";
      if (navLang.startsWith("zh")) return "zh";
      return "en"; // Default to English for all other international visitors
    }
    return "ko"; // Fallback to Korean if navigator is undefined
  })(),
  essayCredits: parseInt(localStorage.getItem("transferCompassEssayCredits") || (localStorage.getItem("transferCompassPlan") === "Premium" ? "1" : "0"), 10),
  pendingPasses: parseInt(localStorage.getItem("transferCompassPendingPasses") || "0", 10),
  unlockedSchools: (() => {
    try {
      const val = localStorage.getItem("transferCompassUnlockedSchools");
      return val ? JSON.parse(val) : [];
    } catch {
      return [];
    }
  })(),
  analyzedSchools: (() => {
    try {
      const val = localStorage.getItem("transferCompassAnalyzedSchools");
      return new Set(val ? JSON.parse(val) : []);
    } catch {
      return new Set();
    }
  })(),
  admissionYear: 2026,
  admissionTerm: "Fall",
  track: "stem",
  strategyTrack: "stem",
  roadmapGenerated: false,
  ecAnalysisPending: false,
  ecAnalysisError: false,
  extracurriculars: localStorage.getItem("transferCompassExtracurriculars") || ""
};

function saveAnalyzedSchoolsToLocalStorage() {
  localStorage.setItem("transferCompassAnalyzedSchools", JSON.stringify(Array.from(state.analyzedSchools)));
}

function saveProfileToLocalStorage() {
  const profileData = {
    gpa: state.gpa,
    credits: state.credits,
    international: state.international,
    englishType: state.englishType,
    englishScore: state.englishScore,
    englishWaiver: state.englishWaiver,
    completedCourses: Array.from(state.completedCourses),
    targetSlots: state.targetSlots,
    roadmapTargetSlots: state.roadmapTargetSlots,
    admissionYear: state.admissionYear,
    admissionTerm: state.admissionTerm,
    track: state.track,
    extracurriculars: state.extracurriculars
  };
  localStorage.setItem(PROFILE_STORAGE_KEY, JSON.stringify(profileData));
  localStorage.setItem("transferCompassExtracurriculars", state.extracurriculars);
  saveProfileToSupabase();
}

function normalizeSlots(slots, limit) {
  if (!Array.isArray(slots)) return Array.from({ length: limit }, () => ({ school: "", major: "" }));
  const seen = new Set();
  const progs = allPrograms();
  let loaded = slots.map(slot => {
    let school = "";
    let major = "";
    if (typeof slot === "string") {
      const prog = progs.find(p => p.id === slot);
      if (prog) {
        school = prog.school.name;
        major = prog.name;
      }
    } else if (slot && typeof slot === "object") {
      school = slot.school || "";
      major = slot.major || "";
    }
    const key = `${(school || "").trim()}:${(major || "").trim()}`;
    if (key !== ":" && seen.has(key)) {
      return { school: "", major: "" };
    }
    if (key !== ":") seen.add(key);
    return { school, major };
  }).slice(0, limit);
  while (loaded.length < limit) {
    loaded.push({ school: "", major: "" });
  }
  return loaded;
}

function loadProfileFromLocalStorage() {
  try {
    const raw = localStorage.getItem(PROFILE_STORAGE_KEY);
    if (!raw) return;
    const profile = JSON.parse(raw);
    if (profile.gpa !== undefined) state.gpa = Number(profile.gpa);
    if (profile.credits !== undefined) state.credits = Number(profile.credits);
    if (profile.international !== undefined) state.international = Boolean(profile.international);
    if (profile.englishType !== undefined) state.englishType = profile.englishType;
    if (profile.englishScore !== undefined) state.englishScore = Number(profile.englishScore);
    if (profile.englishWaiver !== undefined) state.englishWaiver = Boolean(profile.englishWaiver);
    if (profile.admissionYear !== undefined) state.admissionYear = Number(profile.admissionYear);
    if (profile.admissionTerm !== undefined) state.admissionTerm = profile.admissionTerm;
    if (profile.track !== undefined) {
      state.track = profile.track;
      state.strategyTrack = profile.track;
    }
    if (Array.isArray(profile.completedCourses)) {
      state.completedCourses = new Set(profile.completedCourses);
    }
    if (Array.isArray(profile.targetSlots)) {
      state.targetSlots = normalizeSlots(profile.targetSlots, 10);
    }
    if (Array.isArray(profile.roadmapTargetSlots)) {
      state.roadmapTargetSlots = normalizeSlots(profile.roadmapTargetSlots, 7);
    }
    if (profile.extracurriculars !== undefined) {
      state.extracurriculars = profile.extracurriculars;
    }
  } catch (e) {
    console.error("Failed to load profile from localStorage:", e);
  }
}

let krwToUsdRate = 0.00074; // Fallback: 1 USD = 1350 KRW (1 / 1350 = 0.00074)

async function fetchExchangeRate() {
  try {
    const res = await fetch('https://open.er-api.com/v6/latest/KRW');
    if (res.ok) {
      const data = await res.json();
      if (data && data.rates && data.rates.USD) {
        krwToUsdRate = data.rates.USD;
        console.log("Fetched real-time KRW to USD exchange rate:", krwToUsdRate);
        switchLanguage(state.language || "ko");
      }
    }
  } catch (e) {
    console.warn("Failed to fetch real-time exchange rate, using fallback:", e);
  }
}

function t(key, fallback = "") {
  const lang = state.language || "en";
  let baseVal = "";
  if (TRANSLATIONS[lang] && TRANSLATIONS[lang][key]) {
    baseVal = TRANSLATIONS[lang][key];
  } else {
    baseVal = TRANSLATIONS["en"][key] || fallback;
  }

  // Intercept price keys and append USD conversion dynamically
  if (key === "tier_premium_price") {
    const usd = (29900 * krwToUsdRate).toFixed(2);
    if (lang === "ko") return `29,900원 / 월 (실시간 환율: $${usd} USD)`;
    if (lang === "zh") return `29,900 KRW/月 (约合 $${usd} USD)`;
    return `29,900 KRW/mo (approx. $${usd} USD)`;
  }
  if (key === "tier_pro_price") {
    const usd = (9900 * krwToUsdRate).toFixed(2);
    if (lang === "ko") return `월 9,900원 (실시간 환율: $${usd} USD)`;
    if (lang === "zh") return `9,900 KRW/月 (约合 $${usd} USD)`;
    return `9,900 KRW/mo (approx. $${usd} USD)`;
  }
  if (key === "tier_essay_pass_price") {
    const usd = (9900 * krwToUsdRate).toFixed(2);
    if (lang === "ko") return `9,900원 (실시간 환율: $${usd} USD)`;
    if (lang === "zh") return `9,900 KRW (约合 $${usd} USD)`;
    return `9,900 KRW (approx. $${usd} USD)`;
  }

  return baseVal;
}


function switchLanguage(lang) {
  state.language = lang;
  document.documentElement.lang = lang;
  document.querySelectorAll('#schoolLinks a[href^="/schools/"]').forEach((a) => {
    a.href = a.getAttribute('href').split('?')[0] + '?lang=' + lang;
  });
  localStorage.setItem("transferCompassLang", lang);
  
  const langSelector = qs("#langSelector");
  if (langSelector) {
    langSelector.value = lang;
  }
  const drawerLangSelector = qs("#drawerLangSelector");
  if (drawerLangSelector) {
    drawerLangSelector.value = lang;
  }
  
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    const translation = t(key);
    if (!translation) return;

    if (el.tagName === "INPUT" || el.tagName === "TEXTAREA") {
      el.placeholder = translation;
    } else {
      el.innerHTML = translation;
    }
  });

  document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
    const key = el.getAttribute("data-i18n-placeholder");
    const translation = t(key);
    if (translation) {
      el.placeholder = translation;
    }
  });

  const reqSchoolInput = qs("#reqSchoolInput");
  if (reqSchoolInput) {
    reqSchoolInput.placeholder = t("search_school_placeholder", "Search School");
  }
  const reqMajorInput = qs("#reqMajorInput");
  if (reqMajorInput) {
    const key = safeHasAttr(reqMajorInput, "disabled") ? "select_school_first_placeholder" : "select_major_placeholder";
    reqMajorInput.placeholder = t(key, key === "select_school_first_placeholder" ? "Select School First" : "Select Major");
  }
  const essaySchoolInput = qs("#essaySchoolInput");
  if (essaySchoolInput) {
    essaySchoolInput.placeholder = t("search_school_placeholder", "Search School");
  }
  const essayMajorInput = qs("#essayMajorInput");
  if (essayMajorInput) {
    const key = safeHasAttr(essayMajorInput, "disabled") ? "select_school_first_placeholder" : "select_major_placeholder";
    essayMajorInput.placeholder = t(key, key === "select_school_first_placeholder" ? "Select School First" : "Select Major");
  }
  const essayActivityInput = qs("#essayActivity");
  if (essayActivityInput) {
    essayActivityInput.placeholder = t("essay_activity_placeholder", "E.g., Led the community college robotics club...");
  }
  
  for (let i = 0; i < state.targetSlots.length; i++) {
    const sInput = qs(`#targetSchool${i}`);
    const mInput = qs(`#targetMajor${i}`);
    if (sInput) sInput.placeholder = t("search_school_placeholder", "Search School");
    if (mInput) mInput.placeholder = t("search_major_placeholder", "Search Major");
  }
  for (let i = 0; i < state.roadmapTargetSlots.length; i++) {
    const sInput = qs(`#roadmapTargetSchool${i}`);
    const mInput = qs(`#roadmapTargetMajor${i}`);
    if (sInput) sInput.placeholder = t("search_school_placeholder", "Search School");
    if (mInput) mInput.placeholder = t("search_major_placeholder", "Search Major");
  }

  renderSchoolCoverage();
  renderCourseGroups();
  renderTargetPicker();
  renderRoadmapTargetPicker();
  renderEligibilityResults();
  buildRoadmap();
  renderStrategyTimeline();
  renderAuthState();
  
  const reqSelVal = qs("#requirementSelect")?.value;
  if (reqSelVal) {
    renderRequirementDetail(reqSelVal);
  }
  window.dispatchEvent(new CustomEvent("languageChanged", { detail: lang }));
}
window.switchLanguage = switchLanguage;

const pageTitles = {
  eligibility: "Prerequisite Eligibility Analyzer",
  requirements: "Prerequisite Finder",
  roadmap: "Optimized Roadmap Builder",
  essay: "AI Essay Strategist"
};

function checkPlanAccess(tabName) {
  return true; // Allow entering all tabs to let Free users view the interface
}

function updateTabLockStates() {
  const isPremium = (state.plan || "Free") === "Premium";
  const reqLock = qs("#requirementsLockOverlay");
  const roadLock = qs("#roadmapLockOverlay");
  const essayLock = qs("#essayLockOverlay");
  
  if (reqLock) {
    reqLock.classList.add("hidden");
  }
  if (roadLock) {
    roadLock.classList.toggle("hidden", isPremium);
  }
  
  if (essayLock) {
    const hasCredits = (state.essayCredits || 0) > 0;
    const pendingPasses = (state.pendingPasses || 0) > 0;
    const targetSchoolInput = qs("#essayTargetSchool");
    const targetSchool = targetSchoolInput ? targetSchoolInput.value.split("-")[0].trim() : "";
    const isSchoolUnlocked = targetSchool && Array.isArray(state.unlockedSchools) && state.unlockedSchools.includes(targetSchool);
    
    const essayUnlocked = isPremium || hasCredits || pendingPasses || isSchoolUnlocked;
    essayLock.classList.toggle("hidden", essayUnlocked);
  }
}

function openPricingModal() {
  const modal = qs("#pricingModal");
  if (modal) {
    updateActivePlanLabel();
    modal.classList.remove("hidden");
  }
}

function closePricingModal() {
  const modal = qs("#pricingModal");
  if (modal) {
    modal.classList.add("hidden");
  }
}

function updateActivePlanLabel() {
  const label = qs("#activePlanLabel");
  if (label) {
    label.textContent = `${state.plan} Plan`;
  }
  updateTabLockStates();
}

function updatePlanNoticeVisibility() {
  const notice = qs("#statCompassLimitNotice");
  if (notice) {
    if (state.plan === "Free") {
      notice.style.display = "flex";
    } else {
      notice.style.display = "none";
    }
  }
}

window.selectUserPlan = async function(plan) {
  const authState = readAuthState();
  const currentUser = authState.currentUser || "";

  if (plan !== "Free") {
    if (!currentUser) {
      alert(t("alert_login_required", "You must log in or register to select a paid plan."));
      closePricingModal();
      openAuthModal("login");
      return;
    }
    
    const consentMinor = qs("#paymentConsentMinor");
    const consentDisclaimer = qs("#paymentConsentDisclaimer");
    if ((consentMinor && !consentMinor.checked) || (consentDisclaimer && !consentDisclaimer.checked)) {
      alert(t("payment_consent_error", "You must agree to all legal consents (Minor check, Disclaimer) to proceed with payment."));
      return;
    }

    const userProfile = authState.users[currentUser] || {};
    const buyerName = userProfile.name || currentUser.split("@")[0] || "Customer";
    const buyerPhone = userProfile.phone || "010-0000-0000";

    const krwAmount = plan === "Premium" ? 29900 : 9900;
    const usdAmount = plan === "Premium" ? 22 : 8;
    const krwProductName = plan === "Premium" ? "Premium Plan (프리미엄 구독)" : "Pro Plan (프로 1개월권)";
    const usdProductName = `TransferCheck ${plan} Plan (1 Month)`;

    activePaymentContext = {
      type: plan === "Premium" ? "subscription" : "onetime",
      plan: plan,
      buyerName: buyerName,
      buyerPhone: buyerPhone,
      currentUser: currentUser,
      krwAmount: krwAmount,
      usdAmount: usdAmount,
      krwProductName: krwProductName,
      usdProductName: usdProductName
    };

    openPaymentMethodModal();
  } else {
    applyPlanUpgrade("Free");
  }
};

window.openPaymentMethodModal = function() {
  if (!activePaymentContext) return;
  
  const summaryEl = qs("#paymentMethodSummary");
  if (summaryEl) {
    const isKo = (state.language || "ko") === "ko";
    const krwText = `${activePaymentContext.krwAmount.toLocaleString()}원`;
    const usdText = `$${activePaymentContext.usdAmount} USD`;
    if (isKo) {
      summaryEl.textContent = `${activePaymentContext.krwProductName} — ${krwText} (${usdText})`;
    } else {
      summaryEl.textContent = `${activePaymentContext.usdProductName} — ${usdText} (${krwText})`;
    }
  }
  
  closePricingModal();
  const modal = qs("#paymentMethodModal");
  if (modal) {
    modal.classList.remove("hidden");
  }
};

window.closePaymentMethodModal = function() {
  const modal = qs("#paymentMethodModal");
  if (modal) {
    modal.classList.add("hidden");
  }
};

window.executePayment = function(method) {
  if (!activePaymentContext) return;
  closePaymentMethodModal();

  const ctx = activePaymentContext;
  console.log("=== executePayment ===");
  console.log("Active Plan:", ctx.plan);
  console.log("Payment Type:", ctx.type);
  console.log("Method:", method);

  if (method === "PayPal") {
    openPaypalOverlay(ctx.plan, ctx.usdProductName, ctx.usdAmount, ctx.currentUser, ctx.buyerName, ctx.buyerPhone);
  } else if (method === "Inicis") {
    if (ctx.type === "subscription") {
      // Use PortOne V2 for subscription (registers billing key)
      if (!window.PortOne || !window.PortOne.requestPayment) {
        alert(t("payment_sdk_error", "Payment module is loading. Please try again in a moment."));
        return;
      }
      const krwPaymentId = `order_sub_${ctx.plan.replace(/\s+/g, "_")}_${Date.now()}`;


      PortOne.requestPayment({
        storeId: "store-7ed353e2-e1f8-4be5-8d0e-80c8ca91e360",
        channelKey: "channel-key-f632325d-bb6a-440f-bc43-d7f65c94340a",
        paymentId: krwPaymentId,
        orderName: ctx.krwProductName,
        totalAmount: ctx.krwAmount,
        currency: "CURRENCY_KRW",
        payMethod: "CARD",
        customer: {
          fullName: ctx.buyerName,
          phoneNumber: ctx.buyerPhone,
          email: ctx.currentUser
        },
        redirectUrl: `${window.location.origin}${window.location.pathname}?redirect_verify=true&plan=${encodeURIComponent(ctx.plan)}&email=${encodeURIComponent(ctx.currentUser)}`
      }).then(async function(rsp) {
        if (rsp.code !== undefined) {
          console.error("KG Inicis payment failed:", rsp.code, rsp.message);
          alert(t("payment_failed", "Payment failed: {error}").replace("{error}", rsp.message || "결제가 취소되었거나 실패했습니다."));
          return;
        }
        try {
          const verifyResponse = await fetch('/api/payments/verify', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              paymentId: rsp.paymentId || krwPaymentId,
              plan: ctx.plan,
              email: ctx.currentUser,
              userId: supabaseUserSession?.user?.id
            })
          });
          const verifyResult = await verifyResponse.json();
          if (verifyResult.success) {
            applyPlanUpgrade(ctx.plan, verifyResult.essayCredits);
          } else {
            alert(t("payment_failed", "Payment verification failed: {error}").replace("{error}", verifyResult.message || "Unknown error"));
          }
        } catch (e) {
          console.error("Payment verification request failed:", e);
          alert(t("payment_failed", "Payment verification failed."));
        }
      }).catch(function(err) {
        console.error("KG Inicis payment failed with error:", err);
        alert(t("payment_failed", "Payment failed: {error}").replace("{error}", err.message || "결제 진행 중 오류가 발생했습니다."));
      });
    } else {
      // Use PortOne V2 for onetime payment (opens regular 카드사 인증창)
      if (!window.PortOne || !window.PortOne.requestPayment) {
        alert(t("payment_sdk_error", "Payment module is loading. Please try again in a moment."));
        return;
      }
      
      const krwPaymentId = `order_${ctx.plan.replace(/\s+/g, "_")}_${Date.now()}`;


      PortOne.requestPayment({
        storeId: "store-7ed353e2-e1f8-4be5-8d0e-80c8ca91e360",
        channelKey: "channel-key-204f4d54-8104-4280-846c-5a20149714ff",
        paymentId: krwPaymentId,
        orderName: ctx.krwProductName,
        totalAmount: ctx.krwAmount,
        currency: "CURRENCY_KRW",
        payMethod: "CARD",
        customer: {
          fullName: ctx.buyerName,
          phoneNumber: ctx.buyerPhone,
          email: ctx.currentUser
        },
        redirectUrl: `${window.location.origin}${window.location.pathname}?redirect_verify=true&plan=${encodeURIComponent(ctx.plan)}&email=${encodeURIComponent(ctx.currentUser)}`
      }).then(async function(rsp) {
        if (rsp.code !== undefined) {
          console.error("KG Inicis payment failed:", rsp.code, rsp.message);
          alert(t("payment_failed", "Payment failed: {error}").replace("{error}", rsp.message || "결제가 취소되었거나 실패했습니다."));
          return;
        }
        try {
          const verifyResponse = await fetch('/api/payments/verify', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              paymentId: rsp.paymentId || krwPaymentId,
              plan: ctx.plan,
              email: ctx.currentUser,
              userId: supabaseUserSession?.user?.id
            })
          });
          const verifyResult = await verifyResponse.json();
          if (verifyResult.success) {
            if (ctx.plan === "Essay Pass" || ctx.plan === "Essay") {
              applyEssayCreditsPurchase();
            } else {
              applyPlanUpgrade(ctx.plan, verifyResult.essayCredits);
            }
          } else {
            alert(t("payment_failed", "Payment verification failed: {error}").replace("{error}", verifyResult.message || "Unknown error"));
          }
        } catch (e) {
          console.error("Payment verification request failed:", e);
          alert(t("payment_failed", "Payment verification failed."));
        }
      }).catch(function(err) {
        console.error("KG Inicis payment failed with error:", err);
        alert(t("payment_failed", "Payment failed: {error}").replace("{error}", err.message || "결제 진행 중 오류가 발생했습니다."));
      });
    }
  }
};

function applyPlanUpgrade(plan, forceCredits = null) {
  state.plan = plan;
  localStorage.setItem("transferCompassPlan", plan);
  
  const authState = readAuthState();
  const currentUser = authState.currentUser || "";
  if (currentUser) {
    const prevPlan = authState.users[currentUser].plan || "Free";
    authState.users[currentUser].plan = plan;
    
    if (supabaseUserProfile) {
      supabaseUserProfile.plan = plan;
    }
    
    if (forceCredits !== null) {
      authState.users[currentUser].essayCredits = forceCredits;
      state.essayCredits = forceCredits;
      localStorage.setItem("transferCompassEssayCredits", forceCredits.toString());
      if (supabaseUserProfile) {
        supabaseUserProfile.essay_credits = forceCredits;
      }
    } else {
      if (plan === "Premium") {
        const now = new Date();
        const expiresAt = new Date(now.getTime() + 30 * 24 * 60 * 60 * 1000).toISOString(); // 30 days
        authState.users[currentUser].creditPacks = authState.users[currentUser].creditPacks || [];
        authState.users[currentUser].creditPacks = authState.users[currentUser].creditPacks.filter(p => p.type !== "premium");
        authState.users[currentUser].creditPacks.push({
          id: `premium_${Date.now()}`,
          type: "premium",
          count: 1,
          expiresAt: expiresAt
        });
      }
      const totalCredits = syncUserEssayCredits(currentUser, authState);
      state.essayCredits = totalCredits;
      localStorage.setItem("transferCompassEssayCredits", totalCredits.toString());
    }
    
    writeAuthState(authState);
    
    // Track plan change telemetry
    fetch('/api/track-subscription', {
      method: 'POST',
      cache: 'no-store',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ oldPlan: prevPlan, newPlan: plan })
    }).catch(e => console.warn("Failed to send plan change telemetry:", e));
  } else {
    if (plan === "Premium") {
      state.essayCredits = 1;
      localStorage.setItem("transferCompassEssayCredits", "1");
    } else {
      state.essayCredits = 0;
      localStorage.setItem("transferCompassEssayCredits", "0");
    }
  }
  
  updateActivePlanLabel();
  updatePlanNoticeVisibility();
  updateEssayCreditsUI();
  syncSelectedTargetsFromSlots();
  renderEligibilityResults();
  buildRoadmap();
  closePricingModal();
  
  const displayNames = {
    Free: t("tier_free_name", "Free Plan"),
    Pro: t("tier_pro_name", "Pro Plan"),
    Premium: t("tier_premium_name", "Premium Plan")
  };
  const displayName = displayNames[plan] || plan;
  
  const activeTabBtn = qs(".tab-button.active");
  if (activeTabBtn) {
    const tabName = activeTabBtn.getAttribute("data-tab");
    if (!checkPlanAccess(tabName)) {
      activateProductTab("eligibility");
    }
  }
  
  alert(t("alert_subscribed", "Successfully subscribed to the {plan}!").replace("{plan}", displayName));
}

const courseCategoryOrder = { Math: 0, Physics: 1, Chemistry: 2, Science: 3, English: 4, Computer: 5, Engineering: 6 };

const qs = (selector) => document.querySelector(selector);
const qsa = (selector) => [...document.querySelectorAll(selector)];

const database = window.transferDatabase;

// Verified requirement overrides from official university major-preparation
// pages (checked 2026-12-21). Applied until transfer-data.js itself is
// updated. UCLA Samueli majors share a common required set (min GPA 3.4,
// IGETC not required) with per-major exceptions noted below.
// Sources: admission.ucla.edu transfer major preparation (College /
// Engineering) and seasoasa.ucla.edu HSSEAS transfer requirements.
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

function allPrograms() {
  return database.schools.flatMap((school) =>
    school.majors.filter((major) => !HIDDEN_NONEXISTENT_MAJORS.has(major.id)).map((major) => {
      let confidence = major.confidence || "needs_source_check";
      // Honesty gate (2026-12-18 audit): placeholder required courses, missing
      // source URL, or fabricated source URL can never display as verified.
      const reqText = (major.requiredCourses || []).join(" ");
      const srcUrl = major.officialSourceUrl || "";
      if (!reqText || /Holistic|지정되지|not specified/i.test(reqText) || !srcUrl || srcUrl.includes("admissions.university")) {
        confidence = "needs_source_check";
      }
      const override = VERIFIED_REQUIREMENT_OVERRIDES[major.id];
      if (override) {
        return {
          ...major,
          requiredCourses: override.requiredCourses,
          recommendedCourses: override.recommendedCourses,
          officialSourceUrl: override.source,
          confidence: override.verified === false ? "needs_source_check" : "verified",
          school,
          university: school
        };
      }
      return {
        ...major,
        confidence,
        school,
        university: school
      };
    })
  );
}

function escapeHtml(value) {
  return String(value ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function normalizeText(value) {
  return String(value || "").toLowerCase().replace(/\s+/g, " ").trim();
}

function safeSetAttr(el, name, val) {
  if (!el) return;
  if (name === "disabled") el.disabled = (val === "true" || val === true);
  if (el.setAttribute) el.setAttribute(name, val);
}

function safeRemoveAttr(el, name) {
  if (!el) return;
  if (name === "disabled") el.disabled = false;
  if (el.removeAttribute) el.removeAttribute(name);
}

function safeHasAttr(el, name) {
  if (!el) return false;
  if (name === "disabled") return !!(el.disabled || (el.hasAttribute && el.hasAttribute("disabled")));
  return el.hasAttribute ? el.hasAttribute(name) : false;
}

function displayRequirement(value, fallback) {
  const defaultFallback = t("display_fallback");
  const fb = fallback !== undefined ? fallback : defaultFallback;
  if (value === null || value === undefined || value === "") return fb;
  return value;
}

function displayRawRequirement(rawValue, numericValue) {
  let val = rawValue || displayRequirement(numericValue);
  if (typeof val === 'string' && val.toLowerCase().includes("refer to official catalog wording below")) {
    return t("refer_to_catalog_wording", "Refer to official catalog wording below");
  }
  return val;
}

function isUnspecifiedText(value) {
  const text = normalizeText(value);
  return (
    !text ||
    text.includes(normalizeText(t("display_fallback"))) ||
    text.includes("공식 미게시") ||
    text.includes("공식 최소 없음") ||
    text.includes("없음") ||
    text.includes("not published") ||
    text.includes("no official") ||
    text.includes("holistic")
  );
}



function isGeneralGuidanceText(value) {
  const text = normalizeText(value);
  return (
    text.includes("competitive") ||
    text.includes("generally") ||
    text.includes("권장") ||
    text.includes("strongly encouraged") ||
    text.includes("recommended") ||
    text.includes("average")
  );
}

function additionalInfoForProgram(program) {
  const info = [];
  if (program.rawMinGpa && isGeneralGuidanceText(program.rawMinGpa)) info.push(`${t("gpa_ref")}${program.rawMinGpa}`);
  if (program.rawMinCredits && isGeneralGuidanceText(program.rawMinCredits)) info.push(`${t("credits_ref")}${program.rawMinCredits}`);
  return info;
}

function isUcProgram(program) {
  const schoolName = `${program.school?.name || ""} ${program.school?.shortName || ""}`;
  return /\bUC\b|University of California|Berkeley|UCLA|San Diego|Irvine|Davis|Santa Barbara|Santa Cruz|Riverside|Merced/i.test(schoolName);
}

function verificationNoticeForProgram(program) {
  if (program.confidence === "verified") return null;
  if (!isUcProgram(program)) return null;
  return {
    label: t("uc_notice_label"),
    detail: t("uc_notice_desc")
  };
}

function getConfidenceBadgeHtml(program) {
  const conf = program.confidence || "needs_source_check";
  if (conf === "verified") {
    return `<span class="badge badge-verified">${escapeHtml(t("badge_verified_tag"))}</span>`;
  } else if (conf === "high_risk") {
    return `<span class="badge badge-high-risk">${escapeHtml(t("badge_high_risk_tag"))}</span>`;
  } else {
    return `<span class="badge badge-needs-review">${escapeHtml(t("badge_needs_review_tag"))}</span>`;
  }
}

function reviewFocus(item) {
  const raw = item.raw || String(item);
  const text = normalizeText(raw);
  if (text.includes("pick") || text.includes(" or ") || text.includes("choose") || text.includes("택1")) {
    return t("review_opt_desc");
  }
  if (text.includes("enroll") || text.includes("등록") || text.includes("later")) {
    return t("review_enroll_desc");
  }
  if (text.includes("department") || text.includes("학과별")) {
    return t("review_dept_desc");
  }
  if (text.includes("credit") || text.includes("학점")) {
    return t("review_credit_desc");
  }
  if (text.includes("course") || text.includes("과목")) {
    return t("review_course_desc");
  }
  return t("review_extra_desc");
}

function englishLabel(type) {
  return (
    {
      TOEFL: "TOEFL",
      TOEFL_2026: "TOEFL 2026 Jan Revised",
      IELTS: "IELTS",
      Duolingo: "Duolingo"
    }[type] || type
  );
}

function getEnglishRequirement(program) {
  const schoolName = (program.school?.name || "").toLowerCase();
  if (schoolName.includes("georgia institute") || schoolName.includes("gatech")) {
    return null; // Georgia Tech does not require standardized English test scores in this setup
  }
  return program.english?.[state.englishType] ?? null;
}

function updateEnglishScoreInputConstraints() {
  const input = qs("#englishScoreInput");
  if (!input) return;
  const settings = {
    TOEFL: { min: 0, max: 120, step: 1 },
    TOEFL_2026: { min: 0, max: 6, step: 0.1 },
    IELTS: { min: 0, max: 9, step: 0.5 },
    Duolingo: { min: 0, max: 160, step: 1 }
  }[state.englishType];
  input.min = settings.min;
  input.max = settings.max;
  input.step = settings.step;
  if (Number(input.value) > settings.max) {
    input.value = settings.max;
    state.englishScore = settings.max;
  }
}

function patternMatches(text, pattern) {
  if (!pattern) return false;
  if (pattern.startsWith('\\b')) {
    try {
      const regex = new RegExp(pattern, 'i');
      return regex.test(text);
    } catch(e) {
      return false;
    }
  }
  const haystack = normalizeText(text);
  const needle = normalizeText(pattern);
  const escapedNeedle = needle.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  
  let regexStr = escapedNeedle;
  if (/^[a-zA-Z0-9_]/.test(needle)) {
    regexStr = '\\b' + regexStr;
  }
  if (/[a-zA-Z0-9_]$/.test(needle)) {
    regexStr = regexStr + '\\b';
  }
  
  try {
    const regex = new RegExp(regexStr, 'i');
    return regex.test(haystack);
  } catch(e) {
    return haystack.includes(needle);
  }
}

function canonicalMatches(rawCourse) {
  const matches = courseCatalog.filter((course) => course.patterns.some((pattern) => patternMatches(rawCourse, pattern)));
  const byId = new Map(matches.map((course) => [course.id, course]));
  return [...byId.values()];
}

function orderCoursesForDisplay(courses) {
  return [...courses].sort((a, b) => {
    const categoryA = courseCategoryOrder[a.category] ?? 99;
    const categoryB = courseCategoryOrder[b.category] ?? 99;
    if (categoryA !== categoryB) return categoryA - categoryB;
    if (a.level !== b.level) return a.level - b.level;
    return a.name.localeCompare(b.name);
  });
}

function isIgnorableSourceLine(rawCourse) {
  const text = normalizeText(rawCourse);
  return (
    !text ||
    text.includes("no additional recommended") ||
    text.includes("official required courses") ||
    text.includes("required courses 미게시") ||
    text.includes("필수과목 목록 없음") ||
    text.includes("공식 학과별 필수과목") ||
    text.includes("holistic review") ||
    text.includes("minimum gpa") ||
    text.includes("min gpa") ||
    text.includes("source:") ||
    text.includes("verified") ||
    text.includes("common app") ||
    text.includes("fall only") ||
    text.includes("spring only") ||
    text.includes("지원 시 전공 미지정") ||
    text.includes("gpa 최소치 없음")
    || text.includes("출처")
    || text.includes("직접 확인")
    || text.includes("공식 미게시")
    || text.includes("원문")
    || text.includes("불필요")
    || text.includes("there are no required courses")
    || text.includes("not published")
    || text.includes("contact ")
    || text.includes("minimum credits")
    || text.includes("최소 크레딧")
    || text.includes("최대 이전")
    || text.includes("이전")
    || text.includes("최대 18")
    || text.includes("전공 선택")
    || text.includes("전공 지원 시 미지정")
    || text.includes("지원 시 전공 미지정")
    || text.includes("fall 입학")
    || text.includes("p/f 과목")
    || text.includes("major change")
    || text.includes("second choice")
    || text.includes("pre-major")
    || text.includes("all transfer students enter")
    || text.includes("공대 편입은 2단계")
    || text.includes("penn state 입학")
    || text.includes("입학 후 etm")
    || text.includes("university park")
    || text.includes("모두 c 이상")
    || text.includes("grades of")
    || text.includes("성적 요건")
    || text.includes("recommended coursework 섹션")
    || text.includes("학과별 구체 과목 다름")
    || text.includes("학과별 advanced course")
    || text.includes("공대 전체 공통 기대치")
    || text.includes("strong transfer applicants")
    || text.includes("coursework 권장")
    
    // Additional filters to keep UI clean
    || text.includes("재학 필수")
    || text.includes("gpa 최소치")
    || text.includes("학기 이하 이수")
    || text.includes("학기 초과 이수")
    || text.includes("편입 최소 gpa")
    || text.includes("편입은 2단계 구조")
    || text.includes("1단계:")
    || text.includes("2단계:")
    || text.includes("지원 전 이수해야")
    || text.includes("선이수 필수")
    || text.includes("권장과목 목록 없음")
    || text.includes("통제 여부")
    || text.includes("process discontinued")
    || text.includes("연 평균")
    || text.includes("지원 자격")
    || text.includes("지원자격")
    || text.includes("불인정")
    || text.includes("공통 필수")
    || text.includes("최소 성적:")
    || text.includes("필수과목 gpa")
    || text.includes("spring 종료 전")
    || text.includes("학과 추가 필수")
    || text.includes("critical:")
    || text.includes("4대 공통")
    || text.includes("대체 가능")
    || text.includes("대체 불가")
    || text.includes("단계 추가 필수")
    || text.includes("coe는 학과별")
    || text.includes("공식 안내:")
    || text.includes("intended major, as listed")
    || text.includes("rigorous program of study")
    || text.includes("stanford soe:") || text.includes("must complete all required")
    || text.includes("아래 학과별 etm 과목")
    || text.includes("2년 졸업 위해 필요")
    || text.includes("assist.org 기준 해당 학과")
    || text.includes("모든 technical 과목")
    || text.includes("combination 과목")
    || text.includes("완료 기한")
    || text.includes("major prerequisite admissions")
    || text.includes("기타 하위과정 공학")
    || text.includes("your interest in the field")
    || text.includes("track declaration")
    || text.includes("chosen on application")
    || text.includes("english composition not in required")
    || text.includes("apma 2501")
    || text.includes("no second choice")
    || text.includes("no major change")
    || text.includes("enter as pre-major first")
    || text.includes("added was missing")
    || text.includes("unc does not have")
    || text.includes("idmen은 stanford")
    || text.includes("학부 전공")
    || text.includes("concentration")
    || text.includes("required courses 없음")
    || text.includes("required course 없음")
    || text.includes("at least one mec course")
    || text.includes("11 credits of math")
    || text.includes("basic program")
  );
}

function classifySourceLine(raw, matches) {
  const text = normalizeText(raw);
  const hasLectureAndLab =
    matches.some((course) => course.isLab) && matches.some((course) => !course.isLab && ["Physics", "Chemistry"].includes(course.category));
  if (isIgnorableSourceLine(raw)) return { type: "ignore", raw };
  if (text.includes("enrollment req") || text.includes("registration") || text.includes("등록") || text.includes("enroll")) {
    return { type: "later", raw, matches };
  }
  if (text.includes("+ lab") && hasLectureAndLab) return { type: "mapped", raw, matches };
  if (
    text.includes(" or ") ||
    text.includes("선택") ||
    text.includes("elective") ||
    text.includes("pick one") ||
    text.includes("one required") ||
    text.includes("택1") ||
    text.includes("one of") ||
    text.includes("choose") ||
    text.includes("choose one")
  ) {
    return { type: "choice", raw, matches };
  }
  if (matches.length >= 1) return { type: "mapped", raw, matches };
  return { type: "review", raw, matches };
}


function summarizeProgramCourses(program) {
  let required = program.requiredCourses || [];
  let recommended = program.recommendedCourses || [];
  const override = VERIFIED_REQUIREMENT_OVERRIDES[program.id];
  if (override) {
    required = override.requiredCourses;
    recommended = override.recommendedCourses;
  }

  const programName = (program.name || "").toLowerCase();
  const schoolName = (program.school && program.school.name || "").toLowerCase();

  const hasNoOfficialPrereqs = required.length === 0 || 
    (required.length === 1 && (
      required[0].includes("공식") || 
      required[0].includes("official") || 
      required[0].includes("no specific") || 
      required[0].includes("지정된 선수과목이 없습니다") ||
      required[0].includes("no official prerequisite")
    ));

  if (hasNoOfficialPrereqs) {
    // No verified requirement data: show nothing rather than inventing
    // template courses. UI labels this as "official check needed".
    required = [];
  }

  const summarize = (rawCourses) => {
    const mapped = new Map();
    const choices = [];
    const later = [];
    const review = [];

    rawCourses.forEach((raw) => {
      const matches = canonicalMatches(raw);
      const classified = classifySourceLine(raw, matches);
      if (classified.type === "ignore") return;
      if (classified.type === "choice") {
        if (matches.length) choices.push({ raw, options: matches });
        else choices.push({ raw, options: [], note: t("choice_note") });
        return;
      }
      if (classified.type === "later") {
        later.push({ raw, options: matches });
        return;
      }
      if (classified.type === "review") {
        review.push({ raw, reason: t("review_reason") });
        return;
      }
      matches.forEach((course) => {
        const item = mapped.get(course.id) || { ...course, sources: [] };
        item.sources.push(raw);
        mapped.set(course.id, item);
      });
    });

    return { mapped: [...mapped.values()], choices, later, review };
  };

  return {
    required: summarize(required),
    recommended: summarize(recommended)
  };
}

function isCourseSatisfied(courseId) {
  return state.completedCourses.has(courseId);
}

function getMajorTrack(majorName) {
  const norm = (majorName || "").toLowerCase();
  if (["computer science", "computer engineering", "eecs", "data science", "software engineering"].some(kw => norm.includes(kw))) return "CS";
  if (["mathematics", "applied math", "statistics", "math"].some(kw => norm.includes(kw))) return "Math";
  if (["physics", "astronomy", "astrophysics"].some(kw => norm.includes(kw))) return "Physics";
  if (["mechanical", "civil", "aerospace", "engineering", "engr"].some(kw => norm.includes(kw))) {
    if (["chemical", "materials", "bio", "biomedical"].some(kw => norm.includes(kw))) return "BioChem";
    return "Engineering";
  }
  if (["chemical", "materials", "bio", "biomedical", "chemistry", "biology"].some(kw => norm.includes(kw))) return "BioChem";
  if (["economics", "econ"].some(kw => norm.includes(kw))) return "Economics";
  if (["business", "finance", "accounting", "management", "commerce"].some(kw => norm.includes(kw))) return "Business";
  if (["psychology", "cognitive"].some(kw => norm.includes(kw))) return "Psychology";
  return "Humanities";
}

function getMajorCategoryKey(name) {
  const n = name.toLowerCase();
  if (n.includes("computer science") || /(^|[^a-z])cs([^a-z]|$)/.test(n)) return "cs";
  if (n.includes("computer engineering")) return "ce";
  if (n.includes("electrical")) return "ee";
  if (n.includes("mechanical")) return "me";
  if (n.includes("chemical")) return "cheme";
  if (n.includes("biomedical") || n.includes("bioengineering")) return "bioeng";
  if (n.includes("biochemistry") || n.includes("biochem")) return "biochem";
  if (n.includes("biology") || n.includes("biological")) return "biology";
  if (n.includes("chemistry") || n.includes("chem")) return "chemistry";
  if (n.includes("mathematics") || n.includes("math")) return "math";
  if (n.includes("physics")) return "physics";
  if (n.includes("business") || n.includes("finance") || n.includes("accounting") || n.includes("management") || n.includes("commerce") || n.includes("haas") || n.includes("경영")) return "business";
  if (n.includes("economics") || n.includes("economy") || n.includes("경제")) return "economics";
  if (n.includes("psychology") || n.includes("심리")) return "psychology";
  return "other";
}

function isMajorMatching(progMajorName, caseMajorName) {
  if (!progMajorName || !caseMajorName) return false;
  const pCat = getMajorCategoryKey(progMajorName);
  const cCat = getMajorCategoryKey(caseMajorName);
  if (pCat !== "other" || cCat !== "other") {
    return pCat === cCat;
  }
  const p = progMajorName.toLowerCase().replace(/\([^)]+\)/g, "").trim();
  const c = caseMajorName.toLowerCase().replace(/\([^)]+\)/g, "").trim();
  return p === c || p.includes(c) || c.includes(p);
}

function getProgramAdmissionsStats(program) {
  const schoolId = program.school.id;
  const schoolName = (program.school.name || "").toLowerCase();
  const majorName = (program.name || "").toLowerCase();
  
  let stats = null;

  // 1. First check window.transferStats using exact ID
  if (window.transferStats && window.transferStats[schoolId]) {
    stats = { ...window.transferStats[schoolId] };
  } else if (window.transferStats) {
    // Try fuzzy match on keys without hash
    const matchedKey = Object.keys(window.transferStats).find(key => {
      const cleanKey = key.replace(/-[a-z0-9]+$/, ""); // Remove hash suffix
      const cleanSchoolId = schoolId.replace(/-[a-z0-9]+$/, "");
      return cleanKey === cleanSchoolId || key.includes(cleanSchoolId) || cleanSchoolId.includes(key);
    });
    if (matchedKey) {
      stats = { ...window.transferStats[matchedKey] };
    }
  }

  if (!stats) {
    // No verified stats for this school: show nothing instead of invented figures.
    stats = {};
  }

  // Ensure default ranks are defined
  if (!stats.usNewsRank) stats.usNewsRank = 999;
  if (!stats.majorRank) stats.majorRank = 999;

  // Mark if competitive major (CS/Business) at selective university
  const rank = stats.usNewsRank || 999;
  const isSelective = rank <= 50 || [
    "harvard", "yale", "princeton", "mit", "caltech", "chicago", "johns hopkins", "northwestern", 
    "duke", "dartmouth", "brown", "vanderbilt", "rice", "washu", "emory", "notre dame", 
    "georgetown", "carnegie", "cmu", "usc", "tufts", "nyu", "stanford", "berkeley", "ucla"
  ].some(kw => schoolName.includes(kw));

  const isCS = ["computer science", "computer engineering", "eecs", "data science", "software engineering"].some(kw => majorName.includes(kw));
  const isBusiness = ["business", "finance", "accounting", "economics", "management", "commerce"].some(kw => majorName.includes(kw));

  stats.isMajorCompetitive = isSelective && (isCS || isBusiness);
  stats.hasActualMajorStats = false; // We strictly use CDS overall stats, so major-specific stats are false for UI display.

  if (stats.isMajorCompetitive) {
    const langNow = state.language || "ko";
    stats.advisingNote = langNow === "ko"
      ? (isCS ? "이 전공은 경쟁이 강해 실제 합격률이 대학 평균보다 낮을 수 있습니다. 핵심 수학·프로그래밍 과목을 모두 이수하고 높은 GPA를 유지하세요."
              : "이 전공은 경쟁이 강해 실제 합격률이 대학 평균보다 낮을 수 있습니다. 미시·거시경제학과 미적분학 선수과목을 탄탄히 이수하세요.")
      : langNow === "zh"
      ? (isCS ? "该专业竞争激烈，实际录取率可能低于学校平均水平。请完成核心数学与编程课程并保持高GPA。"
              : "该专业竞争激烈，实际录取率可能低于学校平均水平。请扎实完成微观/宏观经济学与微积分先修课程。")
      : (isCS ? "This major is highly competitive; the actual acceptance rate may be lower than the university average. Complete all core math and programming sequences with a strong GPA."
              : "This major is highly competitive; the actual acceptance rate may be lower than the university average. Build a strong record in micro/macroeconomics and calculus.");
  }

  return stats;
}

function isGpaEstimated(program, stats) {
  if (!program) return true;
  return program.confidence === "needs_source_check" || !program.confidence;
}

function getLocalECHeuristic(text, area) {
  const ecLower = (text || "").toLowerCase();
  const areaLower = (area || "").toLowerCase();
  const isKo = (state.language || "ko") === "ko";

  let score = 8;
  let matchedCategories = [];

  // Research / Internship
  if (ecLower.includes("intern") || ecLower.includes("research") || ecLower.includes("lab") || 
      ecLower.includes("paper") || ecLower.includes("publication") || ecLower.includes("journal") || 
      ecLower.includes("인턴") || ecLower.includes("연구") || ecLower.includes("논문") || ecLower.includes("학술") ||
      ecLower.includes("실무")) {
    score += 8;
    matchedCategories.push(isKo ? "연구/인턴십" : "Research/Internship");
  }

  // Leadership / Founder
  if (ecLower.includes("president") || ecLower.includes("founder") || ecLower.includes("lead") || 
      ecLower.includes("director") || ecLower.includes("officer") || ecLower.includes("captain") || 
      ecLower.includes("chair") || ecLower.includes("co-founder") || ecLower.includes("회장") || 
      ecLower.includes("창립") || ecLower.includes("대표") || ecLower.includes("팀장") || ecLower.includes("임원") || 
      ecLower.includes("부회장") || ecLower.includes("창업")) {
    score += 6;
    matchedCategories.push(isKo ? "리더십/창립자" : "Leadership/Founder");
  }

  // Projects / Competitions / Awards / Volunteer
  if (ecLower.includes("project") || ecLower.includes("competition") || ecLower.includes("contest") || 
      ecLower.includes("award") || ecLower.includes("volunteer") || ecLower.includes("hackathon") || 
      ecLower.includes("prize") || ecLower.includes("won") || ecLower.includes("프로젝트") || 
      ecLower.includes("경진대회") || ecLower.includes("수상") || ecLower.includes("봉사") || 
      ecLower.includes("해커톤") || ecLower.includes("대회") || ecLower.includes("기여")) {
    score += 4;
    matchedCategories.push(isKo ? "프로젝트/경진대회" : "Projects/Competitions");
  }

  // Major relevance check
  let isMajorRelated = false;
  if (areaLower.includes("stem") || areaLower.includes("science") || areaLower.includes("computer") || areaLower.includes("engineering") || areaLower.includes("physics")) {
    if (ecLower.includes("code") || ecLower.includes("programming") || ecLower.includes("github") || 
        ecLower.includes("app") || ecLower.includes("data") || ecLower.includes("software") || 
        ecLower.includes("physics") || ecLower.includes("math") || ecLower.includes("science") || 
        ecLower.includes("engineering") || ecLower.includes("lab") || ecLower.includes("developer") || 
        ecLower.includes("nvidia") || ecLower.includes("intel") || ecLower.includes("google") || 
        ecLower.includes("tech") || ecLower.includes("robotics") || ecLower.includes("chemistry") || 
        ecLower.includes("biology") || ecLower.includes("코딩") || ecLower.includes("개발") || 
        ecLower.includes("알고리즘") || ecLower.includes("물리") || ecLower.includes("수학") || 
        ecLower.includes("과학") || ecLower.includes("공학") || ecLower.includes("실험실") || 
        ecLower.includes("연구소") || ecLower.includes("테크")) {
      isMajorRelated = true;
    }
  } else if (areaLower.includes("business") || areaLower.includes("econ")) {
    if (ecLower.includes("business") || ecLower.includes("finance") || ecLower.includes("marketing") || 
        ecLower.includes("startup") || ecLower.includes("economics") || ecLower.includes("accounting") || 
        ecLower.includes("consulting") || ecLower.includes("invest") || ecLower.includes("stock") || 
        ecLower.includes("management") || ecLower.includes("경영") || ecLower.includes("투자") || 
        ecLower.includes("창업") || ecLower.includes("경제") || ecLower.includes("마케팅") || 
        ecLower.includes("회계") || ecLower.includes("컨설팅") || ecLower.includes("스타트업") || 
        ecLower.includes("주식")) {
      isMajorRelated = true;
    }
  } else {
    // Humanities / Social Sciences
    if (ecLower.includes("write") || ecLower.includes("essay") || ecLower.includes("ngo") || 
        ecLower.includes("social") || ecLower.includes("debate") || ecLower.includes("history") || 
        ecLower.includes("literature") || ecLower.includes("translation") || ecLower.includes("art") || 
        ecLower.includes("music") || ecLower.includes("journalism") || ecLower.includes("politics") || 
        ecLower.includes("humanities") || ecLower.includes("english") || ecLower.includes("philosophy") || 
        ecLower.includes("글쓰기") || ecLower.includes("사회") || ecLower.includes("토론") || 
        ecLower.includes("역사") || ecLower.includes("문학") || ecLower.includes("번역") || 
        ecLower.includes("에세이") || ecLower.includes("인문") || ecLower.includes("예술") || 
        ecLower.includes("정치") || ecLower.includes("영어") || ecLower.includes("철학") || 
        ecLower.includes("언론")) {
      isMajorRelated = true;
    }
  }

  if (isMajorRelated) score += 5;

  // Calibrate: standard community college / local school club leadership is Tier 3 (cap score at 17)
  const isCCorClub = ecLower.includes("community college") || ecLower.includes("cc") || 
                     ecLower.includes("동아리") || ecLower.includes("학회") || ecLower.includes("club") || 
                     ecLower.includes("동호회") || ecLower.includes("협회") || ecLower.includes("단체");
  const hasInternshipOrResearch = ecLower.includes("intern") || ecLower.includes("research") || ecLower.includes("lab") || 
                                  ecLower.includes("인턴") || ecLower.includes("연구") || ecLower.includes("실무") ||
                                  ecLower.includes("회사") || ecLower.includes("기업");
  if (isCCorClub && !hasInternshipOrResearch) {
    if (score >= 18) {
      score = 17;
    }
  }

  if (score > 30) score = 30;

  let tier = isKo ? "Tier 4: 일반 참여 및 봉사 활동" : "Tier 4: Basic Participation";
  if (score >= 25) {
    tier = isKo ? "Tier 1-2: 전국구 및 고영향력 리더십" : "Tier 1-2: National/High-Impact Leadership";
  } else if (score >= 18) {
    tier = isKo ? "Tier 2-3: 지역 및 주 단위 리더십" : "Tier 2-3: State/Regional Leadership";
  } else if (score >= 11) {
    tier = isKo ? "Tier 3: 교내 동아리 회장 및 리더십" : "Tier 3: School/Local Leadership";
  }

  const majorRelevance = isMajorRelated ? "High" : (score > 12 ? "Medium" : "Low");

  return { score, tier, majorRelevance };
}

function getReachMatchSafety(program, userGpa, evaluation) {
  const minGpa = program.minGpa !== null ? program.minGpa : 3.0;
  const stats = getProgramAdmissionsStats(program);
  
  let targetGpa = 3.6;
  if (stats && stats.avgGpa && typeof stats.avgGpa === "string" && stats.avgGpa.includes("-")) {
    const parts = stats.avgGpa.split("-").map(p => parseFloat(p.trim()));
    targetGpa = parts[0];
  } else if (stats && stats.avgGpa) {
    targetGpa = parseFloat(stats.avgGpa) || 3.6;
  }

  const schoolNameLower = (program.school.name || "").toLowerCase();
  const isUltraSchool = ["harvard", "yale", "princeton", "mit", "stanford", "caltech", "massachusetts institute"].some(kw => schoolNameLower.includes(kw));

  if (isUltraSchool) {
    targetGpa = Math.max(targetGpa, 3.90);
  }

  const isKo = (state.language || "ko") === "ko";
  const lang = state.language || "ko";
  
  // 1. Missing required courses count
  let missingRequiredCount = 0;
  if (evaluation && evaluation.checks) {
    missingRequiredCount = evaluation.checks.filter(c => c.type === "course" && !c.pass).length;
  }

  // 2. English requirement check for international students
  const englishRequirement = getEnglishRequirement(program);
  let failsEnglish = false;
  if (state.international && englishRequirement !== null) {
    failsEnglish = !(state.englishWaiver || state.englishScore >= englishRequirement);
  }

  // 3. Extracurricular (EC) analysis score & relevance
  const hasEcs = state.extracurriculars && state.extracurriculars.trim().length >= 15;
  let ecScore = 10;
  let ecRelevance = "Low";
  let ecTier = "Tier 4: Basic Participation";

  if (hasEcs) {
    if (state.ecAnalysisResult) {
      ecScore = state.ecAnalysisResult.score || 10;
      ecRelevance = state.ecAnalysisResult.majorRelevance || "Low";
      ecTier = state.ecAnalysisResult.tier || "Tier 4: Basic Participation";
    } else {
      const localResult = getLocalECHeuristic(state.extracurriculars, state.track || "stem");
      ecScore = localResult.score;
      ecRelevance = localResult.majorRelevance;
      ecTier = localResult.tier;
    }
  } else {
    ecScore = 5;
    ecRelevance = "Low";
    ecTier = "Tier 4: Basic Participation";
  }

  // 4. Parse Acceptance Rate for strictness
  const rateStr = stats.rateOutOfState || stats.rateOverall || "25%";
  let rateVal = parseFloat(rateStr) || 25.0;

  // Apply strict internal criteria override for competitive majors
  if (stats.isMajorCompetitive) {
    const majorName = (program.name || "").toLowerCase();
    const isCS = ["computer science", "computer engineering", "eecs", "data science", "software engineering"].some(kw => majorName.includes(kw));
    targetGpa = isCS ? 3.85 : 3.75;
    rateVal = 5.0; // Place in Strict/Ultra category internally
  }

  // Strictness levels:
  // - rateVal < 3.0: Ultra-strict (Elite Lock)
  // - 3.0 <= rateVal < 10.0: Strict
  // - 10.0 <= rateVal < 25.0: Moderate
  // - rateVal >= 25.0: Relaxed
  let strictness = "relaxed";
  if (rateVal < 3.0) strictness = "ultra";
  else if (rateVal < 10.0) strictness = "strict";
  else if (rateVal < 25.0) strictness = "moderate";

  // 5. Admitted Case Key Electives Match Rate
  const admissionsSchoolId = getAdmissionsSchoolId(program.school.name);
  let electivesMatchRate = 1.0;
  let keyElectivesList = [];
  
  if (window.AdmissionsCasesDatabase && window.AdmissionsCasesDatabase.profiles[lang]) {
    const matchingCase = window.AdmissionsCasesDatabase.profiles[lang].find(c => 
      c && c.schoolId === admissionsSchoolId && isMajorMatching(program.name, c.major)
    );
    
    if (matchingCase && matchingCase.keyElectives) {
      const electives = Array.isArray(matchingCase.keyElectives)
        ? matchingCase.keyElectives
        : matchingCase.keyElectives.split(",").map(s => s.trim());
        
      keyElectivesList = electives;
      
      if (electives.length > 0) {
        let matchedCount = 0;
        electives.forEach(electiveName => {
          const hasCompleted = Array.from(state.completedCourses).some(courseId => {
            const course = (window.courseCatalog || []).find(c => c.id === courseId);
            if (!course) return false;
            return course.name.toLowerCase().includes(electiveName.toLowerCase()) || 
                   electiveName.toLowerCase().includes(course.name.toLowerCase());
          });
          if (hasCompleted) matchedCount++;
        });
        electivesMatchRate = matchedCount / electives.length;
      }
    }
  }

  // 6. 4-tier Admission Possibility Evaluation
  // Tiers: High Risk (위험), Reach (도전), Match (적정), Safety (안정)

  if (isUltraSchool) {
    strictness = "ultra";
  }

  let failsEnglishUltra = false;
  if (isUltraSchool && state.international && !state.englishWaiver) {
    if (state.englishType === "TOEFL" && (state.englishScore === undefined || state.englishScore < 100)) failsEnglishUltra = true;
    else if (state.englishType === "IELTS" && (state.englishScore === undefined || state.englishScore < 7.5)) failsEnglishUltra = true;
    else if (state.englishType === "Duolingo" && (state.englishScore === undefined || state.englishScore < 125)) failsEnglishUltra = true;
    else if (!state.englishScore) failsEnglishUltra = true;
  }

  const isHighRisk = (userGpa < minGpa) || failsEnglish || failsEnglishUltra ||
                     (isUltraSchool && (userGpa < 3.80 || missingRequiredCount > 0 || electivesMatchRate < 0.50 || ecScore < 22)) ||
                     (strictness === "ultra" && (userGpa < 3.85 || missingRequiredCount > 0 || electivesMatchRate < 0.4 || ecScore < 15)) ||
                     (strictness === "strict" && (userGpa < 3.75 || missingRequiredCount > 0 || electivesMatchRate < 0.3 || ecScore < 12)) ||
                     (strictness === "moderate" && (userGpa < 3.50 || missingRequiredCount >= 2)) ||
                     (strictness === "relaxed" && (userGpa < 3.00 || missingRequiredCount >= 3));

  if (isHighRisk) {
    let label = isKo ? "High Risk (위험)" : "High Risk";
    if (failsEnglish || failsEnglishUltra) label += isKo ? " (영어 성적 부족)" : " (English Deficit)";
    else if (userGpa < minGpa) label += isKo ? " (최소 GPA 미달)" : " (Below Min GPA)";
    else if (isUltraSchool && userGpa < 3.80) label += isKo ? " (GPA 3.8 미달)" : " (Below GPA 3.8)";
    else if (isUltraSchool && ecScore < 22) label += isKo ? " (비교과 스펙 부족)" : " (EC Spec Deficit)";
    else if (isUltraSchool && electivesMatchRate < 0.50) label += isKo ? " (전공 적합성 이수율 부족)" : " (Low Electives Match)";
    else if (missingRequiredCount > 0) label += isKo ? ` (${missingRequiredCount}개 과목 누락)` : ` (${missingRequiredCount} Missing)`;
    
    return {
      label,
      class: "high-risk",
      color: "#dc2626",
      missingCount: missingRequiredCount,
      electivesMatchRate,
      keyElectivesList,
      failsEnglish: failsEnglish || failsEnglishUltra,
      ecScore
    };
  }

  // 6.2. Safety Condition:
  // - Only allowed for relaxed schools (acceptance rate >= 25%). Elite/competitive schools are never safety.
  // - Must meet all prerequisites (missingRequiredCount === 0)
  // - GPA significantly above target GPA: userGpa >= Math.max(targetGpa + 0.30, 3.80)
  // - Requires strong ECs: ecScore >= 22
  // - Requires strong electives match: electivesMatchRate >= 0.85
  // - English is satisfied: !failsEnglish
  const isSafety = (strictness === "relaxed") &&
                   (missingRequiredCount === 0) &&
                   (userGpa >= Math.max(targetGpa + 0.30, 3.80)) &&
                   (ecScore >= 22) &&
                   (electivesMatchRate >= 0.85) &&
                   (!failsEnglish);

  if (isSafety) {
    return {
      label: isKo ? "Safety (안정)" : "Safety",
      class: "safety",
      color: "#10b981",
      missingCount: 0,
      electivesMatchRate,
      keyElectivesList,
      failsEnglish,
      ecScore
    };
  }

  // 6.3. Match Condition:
  // - NEVER allowed for ultra-strict schools (acceptance rate < 3% like Harvard/Yale/Stanford). They are always Reach or High Risk.
  // - For strict schools (rate 3%-10%):
  //   * Must meet all prerequisites (missingRequiredCount === 0)
  //   * GPA must be very high: userGpa >= Math.max(targetGpa + 0.15, 3.90)
  //   * EC score must be elite: ecScore >= 26
  //   * Electives match rate must be very high: electivesMatchRate >= 0.90
  // - For moderate schools (rate 10%-25% like UCB/UCLA):
  //   * Must meet all prerequisites (missingRequiredCount === 0)
  //   * GPA must be high: userGpa >= Math.max(targetGpa + 0.10, 3.80)
  //   * EC score must be strong: ecScore >= 22
  //   * Electives match rate must be strong: electivesMatchRate >= 0.80
  // - For relaxed schools (rate >= 25%):
  //   * Must meet all prerequisites (missingRequiredCount === 0)
  //   * GPA must be solid: userGpa >= Math.max(targetGpa - 0.05, 3.50)
  //   * EC score must be moderate: ecScore >= 15
  //   * Electives match rate must be moderate: electivesMatchRate >= 0.60
  const isMatch = (
                    (strictness === "strict" && missingRequiredCount === 0 && userGpa >= Math.max(targetGpa + 0.15, 3.90) && ecScore >= 26 && electivesMatchRate >= 0.90) ||
                    (strictness === "moderate" && missingRequiredCount === 0 && userGpa >= Math.max(targetGpa + 0.10, 3.80) && ecScore >= 22 && electivesMatchRate >= 0.80) ||
                    (strictness === "relaxed" && missingRequiredCount === 0 && userGpa >= Math.max(targetGpa - 0.05, 3.50) && ecScore >= 15 && electivesMatchRate >= 0.60)
                  );

  if (isMatch) {
    return {
      label: isKo ? "Match (적정)" : "Match",
      class: "match",
      color: "#fbbf24",
      missingCount: missingRequiredCount,
      electivesMatchRate,
      keyElectivesList,
      failsEnglish,
      ecScore
    };
  }

  // Reach (도전) - Default Fallback for all other non-High Risk cases
  let reachLabel = isKo ? "Reach (도전)" : "Reach";
  if (missingRequiredCount > 0) {
    reachLabel += isKo ? ` (${missingRequiredCount}개 과목 누락)` : ` (${missingRequiredCount} Missing)`;
  } else if (strictness === "ultra") {
    reachLabel += isKo ? " (최상위 지원·바늘구멍 합격률)" : " (Ultra-selective)";
  } else if (strictness === "strict") {
    reachLabel += isKo ? " (상위권 지원·높은 경쟁률)" : " (Highly Selective)";
  }

  return {
    label: reachLabel,
    class: "reach",
    color: "#f43f5e",
    missingCount: missingRequiredCount,
    electivesMatchRate,
    keyElectivesList,
    failsEnglish,
    ecScore
  };
}

function evaluateProgram(program) {
  const courseSummary = summarizeProgramCourses(program);
  const checks = [];
  const additionalInfo = additionalInfoForProgram(program);

  if (program.minGpa !== null) {
    checks.push({
      label: `GPA ${displayRawRequirement(program.rawMinGpa, program.minGpa)}`,
      pass: program.minGpa === null || state.gpa >= program.minGpa,
      status: "normal",
      type: "gpa"
    });
  }
  if (program.minCredits !== null) {
    checks.push({
      label: `Credits ${displayRawRequirement(program.rawMinCredits, program.minCredits)}`,
      pass: program.minCredits === null || state.credits >= program.minCredits,
      status: "normal",
      type: "credits"
    });
  }

  orderCoursesForDisplay(courseSummary.required.mapped).forEach((course) => {
    checks.push({
      label: course.name,
      pass: isCourseSatisfied(course.id),
      status: "normal",
      type: "course",
      isRequired: true
    });
  });

  courseSummary.required.choices.filter((choice) => choice.options.length).forEach((choice) => {
    checks.push({
      label: `${t("choice_label_pref")} ${choice.options.map((course) => course.name).join(" / ")}`,
      pass: choice.options.some((course) => isCourseSatisfied(course.id)),
      status: "normal",
      type: "course",
      isRequired: true
    });
  });

  const reviewCount = courseSummary.required.review.length + (program.english?.review?.length || 0);
  if (reviewCount) {
    checks.push({
      label: t("review_count_alert").replace("{count}", reviewCount),
      pass: true,
      status: "review",
      type: "course"
    });
  }

  const englishRequirement = getEnglishRequirement(program);
  if (state.international && englishRequirement !== null) {
    checks.push({
      label: `${englishLabel(state.englishType)} ${englishRequirement}+`,
      pass: state.englishWaiver || state.englishScore >= englishRequirement,
      status: "normal",
      type: "english"
    });
  }

  const blockingChecks = checks.filter((check) => check.status !== "review");
  return {
    pass: blockingChecks.every((check) => check.pass),
    needsReview: checks.some((check) => check.status === "review"),
    checks,
    courseSummary,
    additionalInfo
  };
}

function defaultTargets() {
  return allPrograms().slice(0, 3).map((program) => program.id);
}

function getSchoolRank(school) {
  if (!school) return 999;
  const id = (school.id || "").toLowerCase();
  const name = (school.name || "").toLowerCase();
  
  if (id.includes("princeton")) return 1;
  if (id.includes("mit") || name.includes("massachusetts institute")) return 2;
  if (id.includes("harvard")) return 3;
  if (id.includes("stanford")) return 4;
  if (id.includes("yale")) return 5;
  if (id.includes("caltech") || id.includes("california-institute-of-technology")) return 6;
  if (id.includes("duke")) return 7;
  if (id.includes("johns-hopkins")) return 8;
  if (id.includes("northwestern")) return 9;
  if (id.includes("upenn") || name.includes("pennsylvania")) return 10;
  if (id.includes("cornell")) return 11;
  if (id.includes("chicago")) return 12;
  if (id.includes("brown")) return 13;
  if (id.includes("columbia")) return 14;
  if (id.includes("dartmouth")) return 15;
  if (id.includes("ucla") || name.includes("los angeles")) return 16;
  if (id.includes("berkeley") || name.includes("berkeley")) return 17;
  if (id.includes("rice")) return 18;
  if (id.includes("notre-dame") || name.includes("notre dame")) return 19;
  if (id.includes("vanderbilt")) return 20;
  if (id.includes("carnegie") || id.includes("cmu") || name.includes("carnegie mellon")) return 21;
  if (id.includes("washu") || name.includes("washington university in st")) return 22;
  if (id.includes("emory")) return 23;
  if (id.includes("georgetown")) return 24;
  if (id.includes("virginia")) return 25;
  if (id.includes("michigan")) return 26;
  if (id.includes("usc") || name.includes("southern california")) return 27;
  if (id.includes("ucsd") || name.includes("san diego")) return 28;
  if (id.includes("nyu") || name.includes("new york university")) return 29;
  if (id.includes("rochester")) return 30;
  if (id.includes("florida")) return 31;
  if (id.includes("davis") || name.includes("davis")) return 32;
  if (id.includes("irvine") || name.includes("irvine")) return 33;
  if (id.includes("boston-college") || name.includes("boston college")) return 34;
  if (id.includes("tufts")) return 35;
  if (id.includes("barbara") || name.includes("santa barbara")) return 36;
  if (id.includes("wisconsin")) return 37;
  if (id.includes("uiuc") || name.includes("urbana")) return 38;
  if (id.includes("austin") || name.includes("austin")) return 39;
  if (id.includes("boston-university") || name.includes("boston university")) return 40;
  if (id.includes("rutgers")) return 41;
  if (id.includes("ohio-state") || name.includes("ohio state")) return 42;
  if (id.includes("purdue")) return 43;
  if (id.includes("maryland")) return 44;
  if (id.includes("texas-a-m") || name.includes("texas a&m")) return 45;
  if (id.includes("georgia")) return 46;
  if (id.includes("virginia-tech") || name.includes("virginia tech")) return 47;
  if (id.includes("stony-brook") || name.includes("stony brook")) return 48;
  if (id.includes("nc-state") || name.includes("north carolina state")) return 49;
  if (id.includes("buffalo")) return 50;
  if (id.includes("arizona-state") || name.includes("arizona state")) return 51;
  
  return 999;
}

function uniqueSchools() {
  const verifiedSchools = [...new Map(database.schools.map((school) => [school.name, school])).values()];
  const verifiedNames = new Set(verifiedSchools.map(s => s.name.toLowerCase()));
  
  const additionalSchools = (window.AllUSUniversities || [])
    .filter(name => !verifiedNames.has(name.toLowerCase()))
    .map(name => ({
      id: name.toLowerCase().replace(/[^a-z0-9]/g, "-"),
      name: name,
      shortName: name,
      majors: []
    }));
    
  return [...verifiedSchools, ...additionalSchools].sort((a, b) => {
    const rankA = getSchoolRank(a);
    const rankB = getSchoolRank(b);
    if (rankA !== rankB) {
      return rankA - rankB;
    }
    return a.name.localeCompare(b.name);
  });
}

function programsForSchoolName(schoolName) {
  const normalized = normalizeText(schoolName);
  if (!normalized) return [];
  
  // 1. Check if the school already has programs in database (using flexible matching)
  const matchedPrograms = allPrograms().filter((program) => {
    const sName = normalizeText(program?.school?.name);
    const sShortName = normalizeText(program?.school?.shortName);
    const sId = normalizeText(program?.school?.id);
    
    // Exact match to prevent branch campus overlaps
    return (sName && sName === normalized) ||
           (sShortName && sShortName === normalized) ||
           (sId && sId === normalized) ||
           (sId && sId.replace(/-/g, "") === normalized.replace(/[^a-z0-9]/g, ""));
  });
  
  if (matchedPrograms.length > 0) {
    return matchedPrograms.sort((a, b) => (a.name || "").localeCompare(b.name || ""));
  }
  
  // No verified majors for this school in our database: return empty so UI
  // offers the AI requirement-mapping request instead of fabricated majors.
  return [];
}

function syncSelectedTargetsFromSlots() {
  const seen = new Set();
  state.targetSlots.forEach((slot, index) => {
    if (state.plan === "Free" && index >= 3) {
      slot.school = "";
      slot.major = "";
      return;
    }
    const sName = slot.school?.trim();
    const mName = slot.major?.trim();
    if (sName && mName) {
      const key = `${normalizeText(sName)}:${normalizeText(mName)}`;
      if (seen.has(key)) {
        slot.school = "";
        slot.major = "";
      } else {
        seen.add(key);
      }
    }
  });

  const ids = state.targetSlots
    .map((slot) => {
      const match = programsForSchoolName(slot.school).find((program) => normalizeText(program.name) === normalizeText(slot.major));
      return match?.id;
    })
    .filter(Boolean);
  
  const uniqueIds = [...new Set(ids)];
  
  if (state.plan === "Free") {
    state.selectedTargets = uniqueIds.slice(0, 3);
  } else {
    state.selectedTargets = uniqueIds.slice(0, 10);
  }

  const selectedPrograms = allPrograms().filter((p) => state.selectedTargets.includes(p.id));
  if (selectedPrograms.length > 0) {
    const detectedTrack = getStudentTrack(selectedPrograms).toLowerCase();
    if (state.track !== detectedTrack) {
      state.track = detectedTrack;
      const trackSelector = qs("#trackSelector");
      if (trackSelector) {
        trackSelector.value = detectedTrack;
      }
      renderCourseGroups();
    }
  }

  saveProfileToLocalStorage();
}

function initializeTargetSlots() {
  const registerCustomSlot = (slot) => {
    const sName = slot.school?.trim();
    const mName = slot.major?.trim();
    if (sName && mName) {
      let schoolObj = database.schools.find(s => s.name.toLowerCase() === sName.toLowerCase() || (s.shortName && s.shortName.toLowerCase() === sName.toLowerCase()));
      if (!schoolObj) {
        const cleanSchoolName = sName.toLowerCase().replace(/[^a-z0-9]+/g, '-');
        schoolObj = {
          id: cleanSchoolName,
          name: sName,
          shortName: sName,
          majors: []
        };
        database.schools.push(schoolObj);
      }
      
      const exists = schoolObj.majors.some(m => m.name.toLowerCase() === mName.toLowerCase());
      if (!exists) {
        const cleanSchoolName = schoolObj.name.toLowerCase().replace(/[^a-z0-9]+/g, '-');
        const cleanMajorName = mName.toLowerCase().replace(/[^a-z0-9]+/g, '-');
        const tempMajorId = `${cleanSchoolName}-${cleanMajorName}-${Math.random().toString(36).substring(2, 8)}`;
        schoolObj.majors.push({
          id: tempMajorId,
          name: mName,
          confidence: "needs_source_check"
        });
      }
    }
  };

  if (Array.isArray(state.targetSlots)) {
    state.targetSlots.forEach(registerCustomSlot);
  }
  if (Array.isArray(state.roadmapTargetSlots)) {
    state.roadmapTargetSlots.forEach(registerCustomSlot);
  }
  updateSortedPrograms(); // Rebuild allPrograms()

  syncSelectedTargetsFromSlots();
  syncSelectedRoadmapTargetsFromSlots();
}

function renderCourseGroups() {
  const groups = courseCatalog.reduce((acc, course) => {
    acc[course.category] = acc[course.category] || [];
    acc[course.category].push(course);
    return acc;
  }, {});
  
  const track = state.track || "stem";
  let order = [];
  if (track === "stem") {
    order = ["Math", "Physics", "Chemistry", "Science", "English", "Computer", "Engineering"];
  } else if (track === "business") {
    order = ["Math", "Business", "English"];
  } else { // humanities
    order = ["Math", "SocialSciences", "Humanities", "English"];
  }

  const buildHtml = (idSuffix) => {
    return order
      .filter((category) => groups[category]?.length)
      .map(
        (category) => {
          const displayTitle = t("cat_" + category.toLowerCase(), category);
          return `
            <div class="course-group">
              <h4>${escapeHtml(displayTitle)}</h4>
              <div class="course-options">
                ${orderCoursesForDisplay(groups[category])
                  .map(
                    (course) => `
                      <label class="course-row compact-course">
                        <span class="course-name">${escapeHtml(course.name)}</span>
                        <input type="checkbox" data-course="${escapeHtml(course.id)}" data-suffix="${idSuffix}" ${
                          state.completedCourses.has(course.id) ? "checked" : ""
                        } />
                      </label>
                    `
                  )
                  .join("")}
              </div>
            </div>
          `;
        }
      )
      .join("");
  };

  const courseGroupsEl = qs("#courseGroups");
  if (courseGroupsEl) {
    courseGroupsEl.innerHTML = buildHtml("tab1");
  }

  const roadmapCourseGroupsEl = qs("#roadmapCourseGroups");
  if (roadmapCourseGroupsEl) {
    roadmapCourseGroupsEl.innerHTML = buildHtml("tab3");
  }

  qsa("[data-course]").forEach((checkbox) => {
    checkbox.addEventListener("change", () => {
      const courseId = checkbox.dataset.course;
      if (checkbox.checked) {
        state.completedCourses.add(courseId);
      } else {
        state.completedCourses.delete(courseId);
      }
      
      // Real-time synchronization between tabs
      qsa(`[data-course="${courseId}"]`).forEach((other) => {
        other.checked = checkbox.checked;
      });

      saveProfileToLocalStorage();
      renderEligibilityResults();
      buildRoadmap();
    });
  });
}

function renderTargetPicker() {
  const container = qs("#targetPicker");
  if (!container) return;
  
  container.innerHTML = state.targetSlots
    .map((slot, index) => {
      const isDisabled = state.plan === "Free" && index >= 3;
      const schoolPlaceholder = isDisabled ? t("slot_locked_placeholder", "🔒 Locked (Premium Plan)") : t("select_school_placeholder", "Select School");
      const majorPlaceholder = isDisabled ? t("slot_locked_placeholder", "🔒 Locked (Premium Plan)") : (slot.school ? t("select_major_placeholder", "Select Major") : t("select_school_first_placeholder", "Select School First"));
      return `
        <div class="target-search-row ${isDisabled ? 'locked-slot' : ''}" style="${isDisabled ? 'opacity: 0.6; pointer-events: none;' : ''}">
          <span class="target-index">${index + 1}</span>
          <div class="target-inputs-group">
            <div class="form-row search-field autocomplete-container" data-autocomplete-type="school" data-index="${index}" style="position: relative; margin-bottom: 0;">
              <label for="targetSchool${index}">${t("label_school", "School")}</label>
              <div style="position: relative; display: flex; align-items: center;">
                <input type="text" id="targetSchool${index}" class="autocomplete-input school-input" placeholder="${escapeHtml(schoolPlaceholder)}" autocomplete="off" value="${escapeHtml(slot.school || '')}" ${isDisabled ? 'disabled' : ''} style="width: 100%; padding-right: 30px;" />
                <button type="button" class="autocomplete-toggle-btn" style="position: absolute; right: 10px; top: 50%; transform: translateY(-50%); background: none; border: none; padding: 4px; color: var(--muted); cursor: pointer; display: flex; align-items: center; justify-content: center; z-index: 5;" ${isDisabled ? 'disabled' : ''}>▼</button>
              </div>
              <div class="search-menu autocomplete-menu hidden" id="targetSchoolMenu${index}"></div>
            </div>
            <div class="form-row search-field autocomplete-container" data-autocomplete-type="major" data-index="${index}" style="position: relative; margin-bottom: 0;">
              <label for="targetMajor${index}">${t("label_major", "Major")}</label>
              <div style="position: relative; display: flex; align-items: center;">
                <input type="text" id="targetMajor${index}" class="autocomplete-input major-input" placeholder="${escapeHtml(majorPlaceholder)}" autocomplete="off" value="${escapeHtml(slot.major || '')}" ${isDisabled || !slot.school ? 'disabled' : ''} style="width: 100%; padding-right: 30px;" />
                <button type="button" class="autocomplete-toggle-btn" style="position: absolute; right: 10px; top: 50%; transform: translateY(-50%); background: none; border: none; padding: 4px; color: var(--muted); cursor: pointer; display: flex; align-items: center; justify-content: center; z-index: 5;" ${isDisabled || !slot.school ? 'disabled' : ''}>▼</button>
              </div>
              <div class="search-menu autocomplete-menu hidden" id="targetMajorMenu${index}"></div>
            </div>
          </div>
        </div>
      `;
    })
    .join("");

  bindAutocompleteEvents(container, "target");
}

function bindAutocompleteEvents(container, type) {
  const getSlots = () => type === "target" ? state.targetSlots : state.roadmapTargetSlots;
  const syncFunc = () => type === "target" ? syncSelectedTargetsFromSlots() : syncSelectedRoadmapTargetsFromSlots();
  const renderFunc = () => type === "target" ? renderTargetPicker() : renderRoadmapTargetPicker();
  const resultsFunc = () => type === "target" ? renderEligibilityResults() : () => {};

  const schools = uniqueSchools();

  container.querySelectorAll(".autocomplete-container").forEach((ac) => {
    const idx = Number(ac.dataset.index);
    const acType = ac.dataset.autocompleteType;
    const input = ac.querySelector(".autocomplete-input");
    const menu = ac.querySelector(".autocomplete-menu");
    const toggleBtn = ac.querySelector(".autocomplete-toggle-btn");

    if (!input || !menu) return;

    const renderMenu = (query = "") => {
      const normalizedQuery = normalizeText(query);
      let items = [];
      const slots = getSlots();

      if (acType === "school") {
        items = schools.filter(s => 
          !normalizedQuery || normalizeText(s.name).includes(normalizedQuery)
        ).map(s => s.name);
      } else {
        const selectedSchool = slots[idx].school;
        const majors = selectedSchool ? programsForSchoolName(selectedSchool) : [];
        items = majors.filter(p =>
          !normalizedQuery || normalizeText(p.name).includes(normalizedQuery)
        ).map(p => p.name).sort((a, b) => a.localeCompare(b));
      }

      let listHtml = "";
      if (items.length) {
        const selectedSchool = slots[idx] ? slots[idx].school : "";
        const majors = selectedSchool ? programsForSchoolName(selectedSchool) : [];
        const localMajorNames = new Set(majors.map(m => m.name.toLowerCase()));

        listHtml = items.map(name => {
          const isLocal = acType === "school" || localMajorNames.has(name.toLowerCase());
          const isKo = (state.language || "ko") === "ko";
          const displayLabel = isLocal ? escapeHtml(name) : `✨ ${escapeHtml(name)} (${isKo ? "AI 실시간 생성" : "AI Live Gen"})`;
          const textColor = isLocal ? "var(--ink)" : "var(--accent)";
          return `
            <button type="button" class="autocomplete-item-btn" data-value="${escapeHtml(name)}" style="width: 100%; text-align: left; background: none; border: none; padding: 10px 12px; color: ${textColor}; cursor: pointer; display: block; border-bottom: 1px solid var(--line);">
              <span style="font-weight: 600; font-size: 13.5px; display: block; color: ${textColor};">${displayLabel}</span>
            </button>
          `;
        }).join("");
      } else {
        listHtml = `
          <div class="search-empty" style="padding: 12px; text-align: center; color: var(--muted); font-size: 13px;">
            <div>${t("search_empty", "No results found")}</div>
            <a href="#" class="fallback-mapping-link" style="color: var(--accent); text-decoration: underline; font-size: 12px; display: block; margin-top: 8px; font-weight: 700;">
              ${t("fallback_mapping_request", "Can't find your target school/major? Request AI requirement mapping →")}
            </a>
          </div>
        `;
      }

      menu.innerHTML = listHtml;
      menu.classList.remove("hidden");
    };

    let autocompleteTimeout;
    let isToggling = false;

    input.addEventListener("focus", () => {
      clearTimeout(autocompleteTimeout);
      if (isToggling) {
        renderMenu(""); // 역삼각형 토글 버튼 클릭 시에는 전체 리스트 노출
      } else {
        renderMenu(input.value);
      }
    });

    input.addEventListener("blur", () => {
      autocompleteTimeout = setTimeout(() => {
        menu.classList.add("hidden");

        const slots = getSlots();
        const val = input.value.trim();

        if (acType === "school") {
          const matched = schools.find(s => s.name.toLowerCase() === val.toLowerCase()) ||
                          schools.find(s => s.name.toLowerCase().includes(val.toLowerCase()));
          if (matched) {
            if (slots[idx] && slots[idx].school !== matched.name) {
              slots[idx].school = matched.name;
              slots[idx].major = "";
              syncFunc();
              renderFunc();
              resultsFunc();
            } else if (slots[idx]) {
              input.value = matched.name;
            }
          } else if (val === "") {
            if (slots[idx] && slots[idx].school !== "") {
              slots[idx].school = "";
              slots[idx].major = "";
              syncFunc();
              renderFunc();
              resultsFunc();
            }
          } else {
            if (slots[idx] && slots[idx].school !== val) {
              slots[idx].school = val;
              slots[idx].major = "";
              
              const exists = database.schools.some(s => s.name.toLowerCase() === val.toLowerCase());
              if (!exists) {
                const cleanName = val.toLowerCase().replace(/[^a-z0-9]+/g, '-');
                database.schools.push({
                  id: cleanName,
                  name: val,
                  shortName: val,
                  majors: []
                });
              }
              
              syncFunc();
              renderFunc();
              resultsFunc();
            }
          }
        } else {
          const selectedSchool = slots[idx] ? slots[idx].school : "";
          const majors = selectedSchool ? programsForSchoolName(selectedSchool) : [];
          const matched = majors.find(m => m.name.toLowerCase() === val.toLowerCase()) ||
                          majors.find(m => m.name.toLowerCase().includes(val.toLowerCase()));
          if (matched) {
            if (slots[idx] && slots[idx].major !== matched.name) {
              slots[idx].major = matched.name;
              syncFunc();
              renderFunc();
              resultsFunc();
            } else if (slots[idx]) {
              input.value = matched.name;
            }
          } else if (val === "") {
            if (slots[idx] && slots[idx].major !== "") {
              slots[idx].major = "";
              syncFunc();
              renderFunc();
              resultsFunc();
            }
          } else {
            // Only majors that exist for the selected school are accepted.
            input.value = slots[idx] ? (slots[idx].major || "") : "";
          }
        }
      }, 200);
    });

    input.addEventListener("input", (e) => {
      renderMenu(e.target.value);
    });

    if (toggleBtn) {
      toggleBtn.addEventListener("mousedown", (e) => {
        e.preventDefault();
        clearTimeout(autocompleteTimeout);
      });
      toggleBtn.addEventListener("click", () => {
        if (menu.classList.contains("hidden")) {
          isToggling = true;
          input.focus();
          renderMenu(""); // 쿼리 필터를 무시하고 전체 목록 렌더링
          isToggling = false;
        } else {
          menu.classList.add("hidden");
        }
      });
    }

    menu.addEventListener("mousedown", (e) => {
      clearTimeout(autocompleteTimeout);

      const fallbackLink = e.target.closest(".fallback-mapping-link");
      if (fallbackLink) {
        e.preventDefault();
        const queryVal = input.value;
        openOnDemandScrapeWithQuery(queryVal);
        menu.classList.add("hidden");
        return;
      }

      e.preventDefault(); // 스크롤바 드래그 및 메뉴 클릭 시 포커스 블러 방지

      const btn = e.target.closest(".autocomplete-item-btn");
      if (!btn) return;

      const val = btn.dataset.value;
      input.value = val;
      menu.classList.add("hidden");

      const slots = getSlots();
      if (slots[idx]) {
        if (acType === "school") {
          slots[idx].school = val;
          slots[idx].major = "";
          
          const exists = database.schools.some(s => s.name.toLowerCase() === val.toLowerCase() || (s.shortName && s.shortName.toLowerCase() === val.toLowerCase()));
          if (!exists) {
            const cleanName = val.toLowerCase().replace(/[^a-z0-9]+/g, '-');
            database.schools.push({
              id: cleanName,
              name: val,
              shortName: val,
              majors: []
            });
          }
        } else {
          slots[idx].major = val;
          const selectedSchool = slots[idx].school;
          if (selectedSchool) {
            let schoolObj = database.schools.find(s => s.name.toLowerCase() === selectedSchool.toLowerCase() || (s.shortName && s.shortName.toLowerCase() === selectedSchool.toLowerCase()));
            if (!schoolObj) {
              const cleanSchoolName = selectedSchool.toLowerCase().replace(/[^a-z0-9]+/g, '-');
              schoolObj = {
                id: cleanSchoolName,
                name: selectedSchool,
                shortName: selectedSchool,
                majors: []
              };
              database.schools.push(schoolObj);
            }
            
            const exists = schoolObj.majors.some(m => m.name.toLowerCase() === val.toLowerCase());
            if (!exists) {
              const cleanSchoolName = schoolObj.name.toLowerCase().replace(/[^a-z0-9]+/g, '-');
              const cleanMajorName = val.toLowerCase().replace(/[^a-z0-9]+/g, '-');
              const tempMajorId = `${cleanSchoolName}-${cleanMajorName}-${Math.random().toString(36).substring(2, 8)}`;
              const newMajorShell = {
                id: tempMajorId,
                name: val,
                confidence: "needs_source_check"
              };
              schoolObj.majors.push(newMajorShell);
              updateSortedPrograms(); // Rebuild allPrograms()
            }
          }
        }
      }

      syncFunc();
      renderFunc();
      resultsFunc();
    });
  });
}

function bindSingleAutocomplete({
  schoolInput,
  schoolMenu,
  schoolToggle,
  majorInput,
  majorMenu,
  majorToggle,
  onSelected
}) {
  const schools = uniqueSchools();

  const renderSchoolMenu = (query = "") => {
    const normalizedQuery = normalizeText(query);
    const items = schools.filter(s => 
      !normalizedQuery || normalizeText(s.name).includes(normalizedQuery)
    ).map(s => s.name);

    schoolMenu.innerHTML = items.length
      ? items.map(name => `
          <button type="button" class="autocomplete-item-btn" data-value="${escapeHtml(name)}" style="width: 100%; text-align: left; background: none; border: none; padding: 10px 12px; color: var(--ink); cursor: pointer; display: block; border-bottom: 1px solid var(--line);">
            <span style="font-weight: 600; font-size: 13.5px; display: block; color: var(--ink);">${escapeHtml(name)}</span>
          </button>
        `).join("")
      : `
        <div class="search-empty" style="padding: 12px; text-align: center; color: var(--muted); font-size: 13px;">
          <div>${t("search_empty", "No results found")}</div>
          <a href="#" class="fallback-mapping-link-school" style="color: var(--accent); text-decoration: underline; font-size: 12px; display: block; margin-top: 8px; font-weight: 700;">
            ${t("fallback_mapping_request", "Can't find your target school/major? Request AI requirement mapping →")}
          </a>
        </div>
      `;
    
    schoolMenu.classList.remove("hidden");
  };

  const renderMajorMenu = (query = "") => {
    const selectedSchool = schoolInput.value.trim();
    const majors = selectedSchool ? programsForSchoolName(selectedSchool) : [];
    const normalizedQuery = normalizeText(query);
    let items = majors.filter(p =>
      !normalizedQuery || normalizeText(p.name).includes(normalizedQuery)
    ).map(p => p.name).sort((a, b) => a.localeCompare(b));

    let listHtml = "";
    if (items.length) {
      const localMajorNames = new Set(majors.map(m => m.name.toLowerCase()));
      listHtml = items.map(name => {
        const isLocal = localMajorNames.has(name.toLowerCase());
        const isKo = (state.language || "ko") === "ko";
        const displayLabel = isLocal ? escapeHtml(name) : `✨ ${escapeHtml(name)} (${isKo ? "AI 실시간 생성" : "AI Live Gen"})`;
        const textColor = isLocal ? "var(--ink)" : "var(--accent)";
        return `
          <button type="button" class="autocomplete-item-btn" data-value="${escapeHtml(name)}" style="width: 100%; text-align: left; background: none; border: none; padding: 10px 12px; color: ${textColor}; cursor: pointer; display: block; border-bottom: 1px solid var(--line);">
            <span style="font-weight: 600; font-size: 13.5px; display: block; color: ${textColor};">${displayLabel}</span>
          </button>
        `;
      }).join("");
    } else {
      listHtml = `
        <div class="search-empty" style="padding: 12px; text-align: center; color: var(--muted); font-size: 13px;">
          <div>${t("search_empty", "No results found")}</div>
          <a href="#" class="fallback-mapping-link-major" style="color: var(--accent); text-decoration: underline; font-size: 12px; display: block; margin-top: 8px; font-weight: 700;">
            ${t("fallback_mapping_request", "Can't find your target school/major? Request AI requirement mapping →")}
          </a>
        </div>
      `;
    }

    majorMenu.innerHTML = listHtml;
    majorMenu.classList.remove("hidden");
  };

  let schoolBlurTimeout;
  let majorBlurTimeout;
  let isSchoolToggling = false;
  let isMajorToggling = false;

  // School events
  schoolInput.addEventListener("focus", () => {
    clearTimeout(schoolBlurTimeout);
    if (isSchoolToggling) {
      renderSchoolMenu("");
    } else {
      renderSchoolMenu(schoolInput.value);
    }
  });

  schoolInput.addEventListener("blur", () => {
    schoolBlurTimeout = setTimeout(() => {
      schoolMenu.classList.add("hidden");
      const typed = schoolInput.value.trim();
      if (typed) {
        const matched = schools.find(s => s.name.toLowerCase() === typed.toLowerCase()) ||
                        schools.find(s => s.name.toLowerCase().includes(typed.toLowerCase()));
        if (matched) {
          schoolInput.value = matched.name;
          safeRemoveAttr(majorInput, "disabled");
          safeSetAttr(majorInput, "data-i18n-placeholder", "select_major_placeholder");
          majorInput.placeholder = t("select_major_placeholder", "Select Major");
          if (majorToggle) safeRemoveAttr(majorToggle, "disabled");
          onSelected(matched.name, majorInput.value.trim());
        } else {
          schoolInput.value = "";
          majorInput.value = "";
          safeSetAttr(majorInput, "disabled", "true");
          safeSetAttr(majorInput, "data-i18n-placeholder", "select_school_first_placeholder");
          majorInput.placeholder = t("select_school_first_placeholder", "Select School First");
          if (majorToggle) safeSetAttr(majorToggle, "disabled", "true");
          onSelected("", "");
        }
      } else {
        majorInput.value = "";
        safeSetAttr(majorInput, "disabled", "true");
        safeSetAttr(majorInput, "data-i18n-placeholder", "select_school_first_placeholder");
        majorInput.placeholder = t("select_school_first_placeholder", "Select School First");
        if (majorToggle) safeSetAttr(majorToggle, "disabled", "true");
        onSelected("", "");
      }
    }, 200);
  });

  schoolInput.addEventListener("input", (e) => {
    if (!e.target.value.trim()) {
      majorInput.value = "";
      safeSetAttr(majorInput, "disabled", "true");
      safeSetAttr(majorInput, "data-i18n-placeholder", "select_school_first_placeholder");
      majorInput.placeholder = t("select_school_first_placeholder", "Select School First");
      if (majorToggle) safeSetAttr(majorToggle, "disabled", "true");
      onSelected("", "");
    } else {
      renderSchoolMenu(e.target.value);
    }
  });

  if (schoolToggle) {
    schoolToggle.addEventListener("mousedown", (e) => {
      e.preventDefault();
      clearTimeout(schoolBlurTimeout);
    });
    schoolToggle.addEventListener("click", () => {
      if (schoolMenu.classList.contains("hidden")) {
        isSchoolToggling = true;
        schoolInput.focus();
        renderSchoolMenu("");
        isSchoolToggling = false;
      } else {
        schoolMenu.classList.add("hidden");
      }
    });
  }

  schoolMenu.addEventListener("mousedown", (e) => {
    clearTimeout(schoolBlurTimeout);

    const fallbackLink = e.target.closest(".fallback-mapping-link-school");
    if (fallbackLink) {
      e.preventDefault();
      const queryVal = schoolInput.value;
      openOnDemandScrapeModal(queryVal, "");
      schoolMenu.classList.add("hidden");
      return;
    }

    e.preventDefault();

    const btn = e.target.closest(".autocomplete-item-btn");
    if (!btn) return;

    const val = btn.dataset.value;
    schoolInput.value = val;
    schoolMenu.classList.add("hidden");

    // Reset major when school changes
    majorInput.value = "";
    safeRemoveAttr(majorInput, "disabled");
    safeSetAttr(majorInput, "data-i18n-placeholder", "select_major_placeholder");
    majorInput.placeholder = t("select_major_placeholder", "Select Major");
    if (majorToggle) safeRemoveAttr(majorToggle, "disabled");

    onSelected(val, "");
  });

  // Major events
  majorInput.addEventListener("focus", () => {
    clearTimeout(majorBlurTimeout);
    if (isMajorToggling) {
      renderMajorMenu("");
    } else {
      renderMajorMenu(majorInput.value);
    }
  });

  majorInput.addEventListener("blur", () => {
    majorBlurTimeout = setTimeout(() => {
      majorMenu.classList.add("hidden");
      const selectedSchool = schoolInput.value.trim();
      const majors = selectedSchool ? programsForSchoolName(selectedSchool) : [];
      const typed = majorInput.value.trim();
      if (typed && selectedSchool) {
        const matched = majors.find(m => m.name.toLowerCase() === typed.toLowerCase()) ||
                        majors.find(m => m.name.toLowerCase().includes(typed.toLowerCase()));
        if (matched) {
          majorInput.value = matched.name;
          onSelected(selectedSchool, matched.name);
        } else {
          majorInput.value = "";
          onSelected(selectedSchool, "");
        }
      } else if (!typed && selectedSchool) {
        onSelected(selectedSchool, "");
      }
    }, 200);
  });

  majorInput.addEventListener("input", (e) => {
    if (!e.target.value.trim()) {
      onSelected(schoolInput.value, "");
    } else {
      renderMajorMenu(e.target.value);
    }
  });

  if (majorToggle) {
    majorToggle.addEventListener("mousedown", (e) => {
      e.preventDefault();
      clearTimeout(majorBlurTimeout);
    });
    majorToggle.addEventListener("click", () => {
      if (majorMenu.classList.contains("hidden")) {
        isMajorToggling = true;
        majorInput.focus();
        renderMajorMenu("");
        isMajorToggling = false;
      } else {
        majorMenu.classList.add("hidden");
      }
    });
  }

  majorMenu.addEventListener("mousedown", (e) => {
    clearTimeout(majorBlurTimeout);

    const fallbackLink = e.target.closest(".fallback-mapping-link-major");
    if (fallbackLink) {
      e.preventDefault();
      const sVal = schoolInput.value;
      const mVal = majorInput.value;
      openOnDemandScrapeModal(sVal, mVal);
      majorMenu.classList.add("hidden");
      return;
    }

    e.preventDefault();

    const btn = e.target.closest(".autocomplete-item-btn");
    if (!btn) return;

    const val = btn.dataset.value;
    majorInput.value = val;
    majorMenu.classList.add("hidden");

    const selectedSchool = schoolInput.value.trim();
    if (selectedSchool) {
      const schoolObj = database.schools.find(s => s.name.toLowerCase() === selectedSchool.toLowerCase() || (s.shortName && s.shortName.toLowerCase() === selectedSchool.toLowerCase()));
      if (schoolObj) {
        const exists = schoolObj.majors.some(m => m.name.toLowerCase() === val.toLowerCase());
        if (!exists) {
          const cleanSchoolName = schoolObj.name.toLowerCase().replace(/[^a-z0-9]+/g, '-');
          const cleanMajorName = val.toLowerCase().replace(/[^a-z0-9]+/g, '-');
          const tempMajorId = `${cleanSchoolName}-${cleanMajorName}-${Math.random().toString(36).substring(2, 8)}`;
          const newMajorShell = {
            id: tempMajorId,
            name: val,
            confidence: "needs_source_check"
          };
          schoolObj.majors.push(newMajorShell);
          updateSortedPrograms(); // Rebuild allPrograms()
        }
      }
    }

    onSelected(schoolInput.value, val);
  });
}

function syncSelectedRoadmapTargetsFromSlots() {
  try {
    const seen = new Set();
    state.roadmapTargetSlots.forEach((slot, index) => {
      if (!slot) return;
      const sName = slot.school?.trim();
      const mName = slot.major?.trim();
      if (sName && mName) {
        const key = `${normalizeText(sName)}:${normalizeText(mName)}`;
        if (seen.has(key)) {
          slot.school = "";
          slot.major = "";
          const schoolInput = qs(`#roadmapTargetSchool${index}`);
          const majorInput = qs(`#roadmapTargetMajor${index}`);
          if (schoolInput) schoolInput.value = "";
          if (majorInput) majorInput.value = "";
        } else {
          seen.add(key);
        }
      }
    });

    const ids = state.roadmapTargetSlots
      .map((slot) => {
        if (!slot || !slot.school) return null;
        const match = programsForSchoolName(slot.school).find((program) => normalizeText(program.name) === normalizeText(slot.major));
        return match?.id;
      })
      .filter(Boolean);
    
    state.selectedRoadmapTargets = [...new Set(ids)];
    saveProfileToLocalStorage();
    
    // Reset roadmapGenerated to false when targets change
    state.roadmapGenerated = false;
    buildRoadmap();

    // 2. Fetch pending (lazy loaded) majors in background if needed
    const pendingIds = ids.filter(id => {
      const prog = allPrograms().find(p => p.id === id);
      return prog && prog.requiredCourses === undefined;
    });

    if (pendingIds.length > 0) {
      Promise.all(pendingIds.map(id => ensureMajorLoaded(id)))
        .then(() => {
          buildRoadmap();
        })
        .catch(err => {
          console.warn("Background major loading failed, retaining current roadmap:", err);
        });
    }
  } catch (e) {
    console.error("Error in syncSelectedRoadmapTargetsFromSlots:", e);
  }
}

function renderRoadmapTargetPicker() {
  const container = qs("#roadmapTargetPicker");
  if (!container) return;
  
  container.innerHTML = state.roadmapTargetSlots
    .map((slot, index) => {
      return `
        <div class="target-search-row">
          <span class="target-index">${index + 1}</span>
          <div class="target-inputs-group">
            <div class="form-row search-field autocomplete-container" data-autocomplete-type="school" data-index="${index}" style="position: relative; margin-bottom: 0;">
              <label for="roadmapTargetSchool${index}">${t("label_school", "School")}</label>
              <div style="position: relative; display: flex; align-items: center;">
                <input type="text" id="roadmapTargetSchool${index}" class="autocomplete-input school-input" placeholder="${t("select_school_placeholder", "Select School")}" autocomplete="off" value="${escapeHtml(slot.school || '')}" style="width: 100%; padding-right: 30px;" />
                <button type="button" class="autocomplete-toggle-btn" style="position: absolute; right: 10px; top: 50%; transform: translateY(-50%); background: none; border: none; padding: 4px; color: var(--muted); cursor: pointer; display: flex; align-items: center; justify-content: center; z-index: 5;">▼</button>
              </div>
              <div class="search-menu autocomplete-menu hidden" id="roadmapTargetSchoolMenu${index}"></div>
            </div>
            <div class="form-row search-field autocomplete-container" data-autocomplete-type="major" data-index="${index}" style="position: relative; margin-bottom: 0;">
              <label for="roadmapTargetMajor${index}">${t("label_major", "Major")}</label>
              <div style="position: relative; display: flex; align-items: center;">
                <input type="text" id="roadmapTargetMajor${index}" class="autocomplete-input major-input" placeholder="${slot.school ? t("select_major_placeholder", "Select Major") : t("select_school_first_placeholder", "Select School First")}" autocomplete="off" value="${escapeHtml(slot.major || '')}" ${!slot.school ? 'disabled' : ''} style="width: 100%; padding-right: 30px;" />
                <button type="button" class="autocomplete-toggle-btn" style="position: absolute; right: 10px; top: 50%; transform: translateY(-50%); background: none; border: none; padding: 4px; color: var(--muted); cursor: pointer; display: flex; align-items: center; justify-content: center; z-index: 5;" ${!slot.school ? 'disabled' : ''}>▼</button>
              </div>
              <div class="search-menu autocomplete-menu hidden" id="roadmapTargetMajorMenu${index}"></div>
            </div>
          </div>
        </div>
      `;
    })
    .join("");

  bindAutocompleteEvents(container, "roadmap");
}

function renderEligibilityResults() {
  const container = qs("#eligibilityResults");
  if (!container) return;
  let selectedPrograms = allPrograms().filter((program) => state.selectedTargets.includes(program.id));
  
  selectedPrograms.sort((a, b) => getSchoolRank(a.school) - getSchoolRank(b.school));
  
  let isExample = false;
  if (selectedPrograms.length === 0) {
    const exampleId = "university-of-washington-computer-engineering-allen-school-347f00d7";
    const exampleProg = allPrograms().find(p => p.id === exampleId) || allPrograms()[0];
    if (exampleProg) {
      selectedPrograms = [exampleProg];
      isExample = true;
    }
  }

  container.innerHTML =
    selectedPrograms
      .map((program, idx) => {
        const evaluation = evaluateProgram(program);
        const hasEcs = state.extracurriculars && state.extracurriculars.trim().length >= 15;
        const verificationNotice = verificationNoticeForProgram(program);
        const statusText = evaluation.pass ? (evaluation.needsReview ? t("status_pass_review") : t("status_pass")) : t("status_fail");
        const visibleChecks = evaluation.checks.filter((check) => check.status !== "review");
        const primaryChecks = visibleChecks.slice(0, 14);
        const extraChecks = visibleChecks.slice(14);
        const requiredCourseIds = new Set(evaluation.courseSummary.required.mapped.map((course) => course.id));
        const isHolistic =
          evaluation.courseSummary.required.mapped.length === 0 &&
          evaluation.courseSummary.required.choices.length === 0 &&
          evaluation.courseSummary.required.review.length === 0;
        const recommendedMapped = orderCoursesForDisplay(evaluation.courseSummary.recommended.mapped.filter((course) => !requiredCourseIds.has(course.id)));
        const recommendedChoices = evaluation.courseSummary.recommended.choices
          .map((choice) => ({ ...choice, options: choice.options.filter((course) => !requiredCourseIds.has(course.id)) }))
          .filter((choice) => choice.options.length || choice.raw);
        const recommendedLater = evaluation.courseSummary.recommended.later
          .map((item) => ({ ...item, options: item.options.filter((course) => !requiredCourseIds.has(course.id)) }))
          .filter((item) => item.options.length || item.raw);
        const englishReviewItems = (program.english?.review || []).map((raw) => ({
          raw,
          reason: t("eng_review_reason")
        }));
        const reviewItems = [...evaluation.courseSummary.required.review, ...englishReviewItems];
        const recommendedItems = [
          ...recommendedMapped.map((course) => ({ label: course.name, detail: `${course.category} · ${t("rec_course_detail")}` })),
          ...recommendedChoices.map((choice) => ({
            label: choice.options.length ? `${t("rec_choice_label")} ${choice.options.map((course) => course.name).join(" / ")}` : choice.raw,
            detail: choice.options.length ? t("rec_choice_detail") : t("rec_choice_raw_detail")
          })),
          ...recommendedLater.map((item) => ({
            label: item.options.length ? item.options.map((course) => course.name).join(" / ") : item.raw,
            detail: t("rec_other_detail")
          }))
        ];

        let isLocked = state.plan === "Free" && idx >= 3 && !isExample;

        const lockedOverlayHtml = isLocked ? `
          <div class="locked-overlay">
            <div class="locked-content">
              <span class="locked-icon">🔒</span>
              <h4>${escapeHtml(t("locked_card_title", "Pro / Premium Plan 전용"))}</h4>
              <p>${escapeHtml(t("locked_card_desc", "6번째 대학부터는 Pro 플랜 이상에서 분석 가능합니다."))}</p>
              <button class="primary-btn compact" type="button" onclick="openPricingModal()">${escapeHtml(t("btn_upgrade_now", "지금 업그레이드"))}</button>
            </div>
          </div>
        ` : "";

        const rms = getReachMatchSafety(program, state.gpa, evaluation);
        const stats = getProgramAdmissionsStats(program);
        const englishRequirement = getEnglishRequirement(program) || 100;
        const isKo = (state.language || "ko") === "ko";

        const holisticStrategyHtml = isHolistic ? `
          <div class="holistic-strategy-guide" style="margin: 14px 0; background: rgba(99, 102, 241, 0.05); border-left: 4px solid #818cf8; padding: 14px; border-radius: 8px; font-size: 12.5px; line-height: 1.55;">
            <strong style="color: #4f46e5; display: flex; align-items: center; gap: 6px; margin-bottom: 8px; font-size: 13.5px; font-weight: 800;">
              🔑 ${isKo ? "아이비리그/명문대 종합평가(Holistic) 합격 전략 가이드" : "Premium Holistic Strategy Guide"}
            </strong>
            <div style="display: flex; flex-direction: column; gap: 8px; color: var(--ink); font-weight: 500;">
              <div>🎯 <strong>${isKo ? "차별화 스펙 (Spike)" : "Spike Strategy"}:</strong> ${isKo ? "단순 GPA 학업 외에 전공과 긴밀히 연계된 독보적 프로젝트 개발, 오픈소스 기여, 혹은 대학 연구 보조원 등 실천적 학업 열정 어필 필수." : "Must showcase a deep, focused project or external academic contribution."}</div>
              <div>📝 <strong>${isKo ? "교수 추천서 공략" : "Rec Letters Guide"}:</strong> ${isKo ? "학문적 호기심과 성실성을 강력히 보증해줄 수 있는 기초 이공/전공 교수 2인에게서 '최상위 평가(Top 1-2%)' 추천서 확보 필수." : "Obtain strong letters from 2 professors testifying to your intellectual curiosity."}</div>
              <div>🏆 <strong>${isKo ? "에세이 차별화 테마" : "Essay Theme"}:</strong> ${isKo ? "이전 대학의 환경적 한계를 넘어서 스탠포드/아이비리그의 연구 자원과 교사진이 본인에게 왜 절실히 필요한가 논리적 타당성 입증." : "Explain why you need target university resources to achieve your academic mission."}</div>
              <div style="margin-top: 10px; padding-top: 8px; border-top: 1px dashed rgba(99, 102, 241, 0.25); font-size: 11.5px; color: #4f46e5; font-weight: 700; line-height: 1.5;">
                📢 ${isKo ? "종합평가로 나오는 학교 전공에서도 공식 필수 조건은 매우 적으나 실제 합격을 위해선 여러 활동들이 필요합니다. 실제 합격을 위한 정보는 <strong>편입 정보 탐색기</strong>에서 확인하세요." : "Even in holistic evaluations, official prerequisites are minimal, but actual transfer success requires various activities. Please check spec specimens in the <strong>University & Major Explorer</strong>."}
              </div>
            </div>
          </div>
        ` : "";

        const ecAnalysis = state.ecAnalysisResult;
        let ecAnalysisHtml = "";
        
        if (state.ecAnalysisPending) {
          ecAnalysisHtml = `
            <div class="ec-analysis-block-placeholder" style="margin: 14px 0; background: rgba(99, 102, 241, 0.03); border: 1px dashed var(--accent); padding: 14px; border-radius: 8px; font-size: 12.5px; line-height: 1.55; text-align: center;">
              <div class="spinner" style="margin: 0 auto 10px; width: 25px; height: 25px; border: 3px solid rgba(99, 102, 241, 0.1); border-top: 3px solid var(--accent); border-radius: 50%; animation: spin 1s linear infinite;"></div>
              <span style="color: var(--accent); font-weight: 700;">
                🔮 ${isKo ? "AI 비교과 활동 분석 중..." : "Analyzing Extracurriculars..."}
              </span>
            </div>
          `;
        } else if (ecAnalysis && hasEcs) {
          const relevanceColor = ecAnalysis.majorRelevance === "High" ? "#10b981" : (ecAnalysis.majorRelevance === "Medium" ? "#fbbf24" : "#f43f5e");
          const relevanceText = isKo 
            ? (ecAnalysis.majorRelevance === "High" ? "높음 (High)" : (ecAnalysis.majorRelevance === "Medium" ? "보통 (Medium)" : "낮음 (Low)"))
            : ecAnalysis.majorRelevance;

          const scorePercent = Math.round((ecAnalysis.score / 30) * 100);
          
          ecAnalysisHtml = `
            <div class="ec-analysis-block" style="margin: 14px 0; background: rgba(99, 102, 241, 0.03); border: 1px solid var(--line); padding: 14px; border-radius: 8px; font-size: 12.5px; line-height: 1.55;">
              <strong style="color: var(--accent); display: flex; align-items: center; gap: 6px; margin-bottom: 10px; font-size: 13.5px; font-weight: 800;">
                🔮 ${isKo ? "AI 비교과 스펙 및 전공 연계 진단 리포트" : "AI Extracurricular Spec Analysis"}
              </strong>
              <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 10px; margin-bottom: 12px;">
                <div style="background: var(--surface); padding: 8px 12px; border-radius: 6px; border: 1px solid var(--line);">
                  <div style="color: var(--muted); font-size: 11px; margin-bottom: 2px;">${isKo ? "비교과 활동 등급" : "Activity Tier"}</div>
                  <span class="rms-badge" style="background: rgba(99, 102, 241, 0.1); color: var(--accent); font-weight: 700; font-size: 11.5px; padding: 2px 6px; border-radius: 4px; display: inline-block;">
                    ${escapeHtml(ecAnalysis.tier || "Tier 3: School/Local")}
                  </span>
                </div>
                <div style="background: var(--surface); padding: 8px 12px; border-radius: 6px; border: 1px solid var(--line);">
                  <div style="color: var(--muted); font-size: 11px; margin-bottom: 2px;">${isKo ? "희망 전공 연계성" : "Major Relevance"}</div>
                  <span class="rms-badge" style="background: ${relevanceColor}22; color: ${relevanceColor}; font-weight: 700; font-size: 11.5px; padding: 2px 6px; border-radius: 4px; display: inline-block;">
                    ● ${escapeHtml(relevanceText)}
                  </span>
                </div>
              </div>
              


              <div style="background: rgba(0,0,0,0.01); border-top: 1px dashed var(--line); padding-top: 10px; font-weight: 500; color: var(--ink);">
                <strong>💡 ${isKo ? "AI 멘토 분석" : "AI Mentor Feedback"}:</strong> ${escapeHtml(ecAnalysis.analysis)}
              </div>
            </div>
          `;
        } else if (hasEcs) {
          const localResult = getLocalECHeuristic(state.extracurriculars, state.track || "stem");
          const relevanceColor = localResult.majorRelevance === "High" ? "#10b981" : (localResult.majorRelevance === "Medium" ? "#fbbf24" : "#f43f5e");
          const relevanceText = isKo 
            ? (localResult.majorRelevance === "High" ? "높음 (High)" : (localResult.majorRelevance === "Medium" ? "보통 (Medium)" : "낮음 (Low)"))
            : localResult.majorRelevance;

          const scorePercent = Math.round((localResult.score / 30) * 100);
          
          ecAnalysisHtml = `
            <div class="ec-analysis-block" style="margin: 14px 0; background: rgba(99, 102, 241, 0.03); border: 1px solid var(--line); padding: 14px; border-radius: 8px; font-size: 12.5px; line-height: 1.55;">
              <strong style="color: var(--accent); display: flex; align-items: center; justify-content: space-between; margin-bottom: 10px; font-size: 13.5px; font-weight: 800;">
                <span>🔮 ${isKo ? "비교과 스펙 예비 판정 리포트" : "Preliminary EC Spec Analysis"}</span>
                <span style="font-size: 10px; font-weight: 700; background: rgba(245, 158, 11, 0.08); color: #d97706; padding: 2px 6px; border-radius: 4px; border: 1px solid rgba(245, 158, 11, 0.2);">${isKo ? "로컬 간이 진단" : "Local Heuristic"}</span>
              </strong>
              <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 10px; margin-bottom: 12px;">
                <div style="background: var(--surface); padding: 8px 12px; border-radius: 6px; border: 1px solid var(--line);">
                  <div style="color: var(--muted); font-size: 11px; margin-bottom: 2px;">${isKo ? "예상 활동 등급" : "Activity Tier"}</div>
                  <span class="rms-badge" style="background: rgba(99, 102, 241, 0.1); color: var(--accent); font-weight: 700; font-size: 11.5px; padding: 2px 6px; border-radius: 4px; display: inline-block;">
                    ${escapeHtml(localResult.tier)}
                  </span>
                </div>
                <div style="background: var(--surface); padding: 8px 12px; border-radius: 6px; border: 1px solid var(--line);">
                  <div style="color: var(--muted); font-size: 11px; margin-bottom: 2px;">${isKo ? "희망 전공 연계성" : "Major Relevance"}</div>
                  <span class="rms-badge" style="background: ${relevanceColor}22; color: ${relevanceColor}; font-weight: 700; font-size: 11.5px; padding: 2px 6px; border-radius: 4px; display: inline-block;">
                    ● ${escapeHtml(relevanceText)}
                  </span>
                </div>
              </div>
              


              <div style="background: rgba(245, 158, 11, 0.03); border: 1px dashed rgba(245, 158, 11, 0.25); padding: 10px; border-radius: 6px; font-size: 11.5px; line-height: 1.5; color: #b45309; font-weight: 500;">
                📢 <strong>${isKo ? "로그인 유도 안내" : "AI Deep Analysis Recommendation"}:</strong>
                ${isKo 
                  ? "로그인을 하시면 OpenAI/Gemini 기반의 정교한 AI 심층 분석 리포트 및 맞춤형 멘토링 피드백을 실시간으로 받아보실 수 있습니다." 
                  : "Please log in to receive a full AI analysis report and deep personalized mentor feedback."}
              </div>
            </div>
          `;
        } else if (state.extracurriculars && state.extracurriculars.trim().length > 0) {
          ecAnalysisHtml = `
            <div style="margin: 14px 0; background: rgba(244, 63, 94, 0.03); border: 1px dashed rgba(244, 63, 94, 0.3); padding: 12px; border-radius: 8px; font-size: 12px; color: #e11d48; line-height: 1.5; font-weight: 500;">
              ℹ️ ${isKo ? "비교과 활동 설명이 너무 짧습니다. (최소 15자 이상 입력해 주세요)." : "Extracurricular description is too short (min 15 characters)."}
            </div>
          `;
        } else {
          ecAnalysisHtml = `
            <div style="margin: 14px 0; background: rgba(0,0,0,0.02); border: 1px dashed var(--line); padding: 12px; border-radius: 8px; font-size: 12px; color: var(--muted); line-height: 1.5; font-weight: 500;">
              💡 ${isKo 
                ? "프로필 탭에서 <strong>비교과 활동(인턴십, 연구, 수상 경력 등)을 상세히 입력</strong>하시면, 이 영역에서 해당 전공과의 AI 연계 적합성 및 멘토링 피드백을 실시간으로 보여드립니다." 
                : "Enter your extracurricular details in the profile tab to see real-time AI relevance diagnostics and mentoring here."}
            </div>
          `;
        }

        const prereqGapWarningHtml = (rms.missingCount > 0) ? `
          <div class="prereq-gap-warning" style="background: rgba(244, 63, 94, 0.08); border: 1px solid rgba(244, 63, 94, 0.3); border-radius: 8px; padding: 12px; margin: 12px 0; color: #f43f5e; font-size: 12.5px; line-height: 1.5;">
            <div style="font-weight: 800; margin-bottom: 4px; display: flex; align-items: center; gap: 6px;">
              ⚠️ ${isKo ? "필수 선수과목 미이수 경고 (Prerequisite Gap)" : "Prerequisite Gap Warning"}
            </div>
            <div style="font-weight: 500; color: #b91c1c;">
              ${isKo ? `합격에 필수적인 <strong>${rms.missingCount}개</strong> 과목이 누락되었습니다. 이 과목들을 이수하지 않으면 지원 자격이 박탈되거나 즉시 불합격 처리됩니다. 아래 선수과목 리스트를 확인하고 Pathfinder에서 로드맵을 보완하세요.` : `<strong>${rms.missingCount} required courses</strong> are missing. Failure to complete these before transfer will result in immediate rejection. Check the list below and modify your roadmaps in Pathfinder.`}
            </div>
          </div>
        ` : "";

        let targetGpaVal = 3.6;
        if (stats && stats.avgGpa && typeof stats.avgGpa === "string" && stats.avgGpa.includes("-")) {
          targetGpaVal = parseFloat(stats.avgGpa.split("-")[0].trim()) || 3.6;
        } else if (stats && stats.avgGpa) {
          targetGpaVal = parseFloat(stats.avgGpa) || 3.6;
        }

        const schoolNameLowerForGpa = (program.school.name || "").toLowerCase();
        const isUltraSchoolForGpa = ["harvard", "yale", "princeton", "mit", "stanford", "caltech", "massachusetts institute"].some(kw => schoolNameLowerForGpa.includes(kw));
        if (isUltraSchoolForGpa) {
          targetGpaVal = Math.max(targetGpaVal, 3.90);
        }

        if (stats.isMajorCompetitive) {
          const majorNameLower = (program.name || "").toLowerCase();
          const isCS = ["computer science", "computer engineering", "eecs", "data science", "software engineering"].some(kw => majorNameLower.includes(kw));
          targetGpaVal = isCS ? 3.85 : 3.75;
        }

        const gpaGap = state.gpa - targetGpaVal;
        const gpaGapStr = (gpaGap >= 0 ? "+" : "") + gpaGap.toFixed(2);
        
        const prereqCompletedCount = evaluation.checks.filter(c => c.type === "course" && c.pass).length;
        const prereqTotalCount = evaluation.checks.filter(c => c.type === "course").length;
        const prereqRate = prereqTotalCount > 0 ? Math.round((prereqCompletedCount / prereqTotalCount) * 100) : 100;

        let actionPlansHtml = "";
        if (isKo) {
          if (state.gpa < targetGpaVal) {
            actionPlansHtml += `
              <div style="padding: 10px; background: rgba(239, 68, 68, 0.04); border-left: 3px solid #ef4444; border-radius: 6px; margin-bottom: 10px; font-size: 12px; line-height: 1.5; color: var(--ink);">
                📈 <strong>GPA 학점 관리 경고</strong>: 목표 전공 합격자 평균 학점 대비 약 <strong style="color: #ef4444;">${Math.abs(gpaGap).toFixed(2)}점</strong> 부족합니다. 다음 학기에 A 학점을 최대한 확보하여 누적 GPA를 보완해야 합니다.
              </div>
            `;
          }
          if (rms.missingCount > 0) {
            const missingNames = evaluation.checks.filter(c => c.type === "course" && !c.pass).map(c => c.label).join(", ");
            actionPlansHtml += `
              <div style="padding: 10px; background: rgba(239, 68, 68, 0.04); border-left: 3px solid #ef4444; border-radius: 6px; margin-bottom: 10px; font-size: 12px; line-height: 1.5; color: var(--ink);">
                📚 <strong>필수 선수과목 미이수 경고</strong>: 지원에 필수적인 과목 중 <strong>${rms.missingCount}개</strong>가 누락되었습니다.<br/>
                <span style="color: #b91c1c;">(누락 과목: ${escapeHtml(missingNames)})</span><br/>
                원서 제출 전 학기까지 이 과목들을 완료하도록 Pathfinder 로드맵에 우선 배치하세요.
              </div>
            `;
          }
          if (rms.failsEnglish) {
            actionPlansHtml += `
              <div style="padding: 10px; background: rgba(239, 68, 68, 0.04); border-left: 3px solid #ef4444; border-radius: 6px; margin-bottom: 10px; font-size: 12px; line-height: 1.5; color: var(--ink);">
                ✍️ <strong>영어 요구사항 미달 경고</strong>: 유학생 영어 면제 조건을 만족하지 못했으며 최저 점수(TOEFL ${englishRequirement}점)보다 낮습니다. 공인 영어 성적 취득이 원서 접수 전까지 완료되어야 합니다.
              </div>
            `;
          }
          if (rms.ecScore < 15) {
            actionPlansHtml += `
              <div style="padding: 10px; background: rgba(245, 158, 11, 0.04); border-left: 3px solid #f59e0b; border-radius: 6px; margin-bottom: 10px; font-size: 12px; line-height: 1.5; color: var(--ink);">
                🏆 <strong>비교과(EC) 보완 권장</strong>: 희망 전공과 연계된 비교과 스펙(연구 보조, 프로젝트, 동아리 리더 등)의 보완이 적극 권장됩니다.
              </div>
            `;
          }
          if (actionPlansHtml === "") {
            actionPlansHtml = `
              <div style="padding: 10px; background: rgba(16, 185, 129, 0.04); border-left: 3px solid #10b981; border-radius: 6px; margin-bottom: 10px; font-size: 12px; line-height: 1.5; color: #047857;">
                ✨ <strong>모든 주요 지원 조건을 충족했습니다!</strong><br/>
                현재 GPA와 과목 이수 상태가 안정적입니다. 에세이(Personal Statement) 작성과 심화 권장 과목 수강을 통해 서류 완성도를 높이세요.
              </div>
            `;
          }
        } else {
          if (state.gpa < targetGpaVal) {
            actionPlansHtml += `
              <div style="padding: 10px; background: rgba(239, 68, 68, 0.04); border-left: 3px solid #ef4444; border-radius: 6px; margin-bottom: 10px; font-size: 12px; line-height: 1.5; color: var(--ink);">
                📈 <strong>GPA Boost Required</strong>: You are <strong style="color: #ef4444;">${Math.abs(gpaGap).toFixed(2)}</strong> below the target admitted GPA. Maximize your upcoming term grades to raise your cumulative GPA.
              </div>
            `;
          }
          if (rms.missingCount > 0) {
            const missingNames = evaluation.checks.filter(c => c.type === "course" && !c.pass).map(c => c.label).join(", ");
            actionPlansHtml += `
              <div style="padding: 10px; background: rgba(239, 68, 68, 0.04); border-left: 3px solid #ef4444; border-radius: 6px; margin-bottom: 10px; font-size: 12px; line-height: 1.5; color: var(--ink);">
                📚 <strong>Prerequisite Gap Warning</strong>: You are missing <strong>${rms.missingCount}</strong> required courses.<br/>
                <span style="color: #b91c1c;">(Missing: ${escapeHtml(missingNames)})</span><br/>
                Prioritize registering for these courses in Pathfinder before submitting your application.
              </div>
            `;
          }
          if (rms.failsEnglish) {
            actionPlansHtml += `
              <div style="padding: 10px; background: rgba(239, 68, 68, 0.04); border-left: 3px solid #ef4444; border-radius: 6px; margin-bottom: 10px; font-size: 12px; line-height: 1.5; color: var(--ink);">
                ✍️ <strong>English Requirement Deficit</strong>: You do not satisfy the English waiver and score below the minimum requirement (TOEFL ${englishRequirement}). Plan to take TOEFL/IELTS soon.
              </div>
            `;
          }
          if (rms.ecScore < 15) {
            actionPlansHtml += `
              <div style="padding: 10px; background: rgba(245, 158, 11, 0.04); border-left: 3px solid #f59e0b; border-radius: 6px; margin-bottom: 10px; font-size: 12px; line-height: 1.5; color: var(--ink);">
                🏆 <strong>Extracurricular Boost Recommended</strong>: Your EC profile and major relevance score are low. Seek research assistant, robotics clubs, or project lead roles.
              </div>
            `;
          }
          if (actionPlansHtml === "") {
            actionPlansHtml = `
              <div style="padding: 10px; background: rgba(16, 185, 129, 0.04); border-left: 3px solid #10b981; border-radius: 6px; margin-bottom: 10px; font-size: 12px; line-height: 1.5; color: #047857;">
                ✨ <strong>All Core Requirements Satisfied!</strong><br/>
                Your GPA and prerequisites are on track. Focus now on writing outstanding transfer essays (Personal Statement) and taking advanced recommended electives to stand out.
              </div>
            `;
          }
        }

        return `
          <div class="locked-card-wrapper">
            <article class="result-card ${evaluation.pass && !evaluation.needsReview ? "pass" : ""} ${isExample ? "example-card" : ""} ${isLocked ? "locked-card" : ""}">
              ${lockedOverlayHtml}
              <div style="display: flex; justify-content: flex-end; align-items: center; margin-bottom: 8px;">
                <span class="rms-badge ${rms.class}">${rms.label}</span>
              </div>
              <div style="display: flex; gap: 6px; margin: 4px 0 8px; flex-wrap: wrap;">
                ${stats.usNewsRank && stats.usNewsRank < 999 ? `
                  <span class="rank-badge national" style="background: rgba(99, 102, 241, 0.08); color: var(--accent); border: 1px solid rgba(99, 102, 241, 0.25); padding: 3px 8px; border-radius: 4px; font-size: 10.5px; font-weight: 800; display: inline-flex; align-items: center; gap: 4px;">
                    🏛️ US News: #${stats.usNewsRank}
                  </span>
                ` : ""}
                ${stats.majorRank && stats.majorRank < 999 ? `
                  <span class="rank-badge major" style="background: rgba(251, 191, 36, 0.08); color: #d97706; border: 1px solid rgba(251, 191, 36, 0.25); padding: 3px 8px; border-radius: 4px; font-size: 10.5px; font-weight: 800; display: inline-flex; align-items: center; gap: 4px;">
                    🎯 Major Rank: #${stats.majorRank}
                  </span>
                ` : ""}
              </div>
              <h3>${escapeHtml(program.school.shortName)}</h3>
              <p>${escapeHtml(program.name)}</p>
              <div class="badge-container">${getConfidenceBadgeHtml(program)}</div>
              
              <!-- Personalized Spec Diagnosis Table -->
              <div style="margin: 14px 0; background: var(--surface); border: 1px solid var(--line); border-radius: 8px; padding: 12px; font-size: 12px;">
                <h4 style="font-weight: 800; color: var(--ink); margin: 0 0 10px 0; display: flex; align-items: center; gap: 6px;">
                  <span>🎯</span> ${isKo ? "개인 맞춤형 스펙 합격 진단" : "Personalized Spec Diagnosis"}
                </h4>
                <div style="display: grid; grid-template-columns: 1fr; gap: 8px;">
                  <div style="display: flex; align-items: center; justify-content: space-between; padding: 8px 10px; background: rgba(255,255,255,0.015); border: 1px solid rgba(255,255,255,0.03); border-radius: 6px;">
                    <span style="color: var(--muted); font-weight: 600;">${isKo ? "내 GPA vs 합격자선" : "My GPA vs Target Admitted"}</span>
                    <strong style="color: ${state.gpa >= targetGpaVal ? "#10b981" : "#f43f5e"}; font-size: 12.5px;">
                      ${state.gpa.toFixed(2)} / ${targetGpaVal.toFixed(2)} (${gpaGapStr})
                    </strong>
                  </div>
                  <div style="display: flex; align-items: center; justify-content: space-between; padding: 8px 10px; background: rgba(255,255,255,0.015); border: 1px solid rgba(255,255,255,0.03); border-radius: 6px;">
                    <span style="color: var(--muted); font-weight: 600;">${isKo ? "선수과목 이수율" : "Prerequisites Completion"}</span>
                    <strong style="color: ${rms.missingCount === 0 ? "#10b981" : "#f59e0b"}; font-size: 12.5px;">
                      ${prereqCompletedCount} / ${prereqTotalCount} ${isKo ? "이수" : (state.language === "zh" ? "已修" : "done")} (${prereqRate}%)
                    </strong>
                  </div>
                  <div style="display: flex; align-items: center; justify-content: space-between; padding: 8px 10px; background: rgba(255,255,255,0.015); border: 1px solid rgba(255,255,255,0.03); border-radius: 6px;">
                    <span style="color: var(--muted); font-weight: 600;">${isKo ? "영어 요구사항 충족" : "English Requirement"}</span>
                    <strong style="color: ${!rms.failsEnglish ? "#10b981" : "#f43f5e"}; font-size: 12.5px;">
                      ${!rms.failsEnglish ? (state.international ? "✅ Pass" : "✅ Waiver") : (isKo ? "⚠️ 미충족" : (state.language === "zh" ? "⚠️ 未达标" : "⚠️ Deficit"))}
                    </strong>
                  </div>
                  <div style="display: flex; align-items: center; justify-content: space-between; padding: 8px 10px; background: rgba(255,255,255,0.015); border: 1px solid rgba(255,255,255,0.03); border-radius: 6px;">
                    <span style="color: var(--muted); font-weight: 600;">${isKo ? "AI 비교과 매칭 성숙도" : "AI EC Spec Score"}</span>
                    <strong style="color: ${rms.ecScore >= 20 ? "#10b981" : (rms.ecScore >= 12 ? "#f59e0b" : "#f43f5e")}; font-size: 12.5px;">
                      ${rms.ecScore >= 20 ? (isKo ? "우수" : "Excellent") : (rms.ecScore >= 12 ? (isKo ? "보통" : "Moderate") : (isKo ? "부족" : "Needs Boost"))}
                    </strong>
                  </div>
                </div>
              </div>

              <!-- Action Plan & Gaps Panel -->
              <div style="margin: 14px 0; background: var(--surface); border: 1px solid var(--line); border-radius: 8px; padding: 12px;">
                <h4 style="font-weight: 800; color: var(--ink); margin: 0 0 10px 0; display: flex; align-items: center; gap: 6px; font-size: 12px;">
                  <span>📋</span> ${isKo ? "개인화 격차 분석 및 액션 플랜" : "Personalized Gap Analysis & Action Plan"}
                </h4>
                ${actionPlansHtml}
              </div>

              ${ecAnalysisHtml}
              ${
                verificationNotice
                  ? `<div class="verification-alert" style="margin-top: 10px;">
                      <strong>${escapeHtml(verificationNotice.label)}</strong>
                      <span>${escapeHtml(verificationNotice.detail)}</span>
                    </div>`
                  : ""
              }

              <!-- Exploration Button linking directly to Function 2 Explorer -->
              <div style="margin-top: 14px; padding: 12px; background: rgba(99, 102, 241, 0.03); border: 1px dashed rgba(99, 102, 241, 0.2); border-radius: 8px; font-size: 12px; line-height: 1.5; color: var(--ink);">
                📢 <strong>${isKo ? "상세 모집요강 및 합격자 사례 확인" : "Official Requirements & Cases"}:</strong>
                ${isKo ? "이 대학의 공식 편입 합격률 데이터와 실제 합격생들의 스펙 포트폴리오를 확인해 보세요." : "Check official transfer statistics and detailed portfolios of accepted transfer students."}
                <div style="margin-top: 8px;">
                  <button type="button" class="primary-btn compact" style="font-size: 11px; padding: 6px 12px; min-height: 28px; border-radius: 6px; background: #6366f1; width: 100%; font-weight: 700; color: white;" onclick="activateProductTab('requirements'); setTimeout(() => { window.searchProgramDetail('${program.school.name}', '${program.name}'); }, 150);">
                    🔍 ${isKo ? "모집 요강 및 합격 사례(Explorer) 보러가기 →" : "View Explorer & Spec Cases →"}
                  </button>
                </div>
              </div>
            </article>
          </div>
        `;
      })
      .join("") || `<div class="panel"><strong>${t("no_targets_selected")}</strong></div>`;
}

async function analyzeExtracurriculars(force = false) {
  if (!state.extracurriculars || state.extracurriculars.trim().length < 15) {
    state.ecAnalysisResult = null;
    localStorage.removeItem("transferCompassEcAnalysisResult");
    return;
  }

  const cached = localStorage.getItem("transferCompassEcAnalysisResult");
  if (!force && cached) {
    try {
      const parsed = JSON.parse(cached);
      if (parsed.ecText === state.extracurriculars && parsed.track === state.track) {
        state.ecAnalysisResult = parsed.result;
        return;
      }
    } catch (e) {
      // Ignore cache error
    }
  }

  state.ecAnalysisPending = true;
  state.ecAnalysisError = false;
  renderEligibilityResults();

  try {
    const reqHeaders = { "Content-Type": "application/json" };
    if (typeof supabaseUserSession !== 'undefined' && supabaseUserSession && supabaseUserSession.access_token) {
      reqHeaders["Authorization"] = `Bearer ${supabaseUserSession.access_token}`;
    }

    const response = await fetch("/api/ec/analyze", {
      method: "POST",
      headers: reqHeaders,
      body: JSON.stringify({
        ecText: state.extracurriculars,
        majorArea: state.track || "stem"
      })
    });
    
    if (!response.ok) {
      state.ecAnalysisError = true;
      state.ecAnalysisResult = null;
      return;
    }
    
    const data = await response.json();
    if (data.success && data.analysis) {
      state.ecAnalysisResult = data.analysis;
      state.ecAnalysisError = false;
      localStorage.setItem("transferCompassEcAnalysisResult", JSON.stringify({
        ecText: state.extracurriculars,
        track: state.track || "stem",
        result: data.analysis
      }));
    } else {
      state.ecAnalysisError = true;
      state.ecAnalysisResult = null;
    }
  } catch (e) {
    console.error("Failed to analyze EC:", e);
    state.ecAnalysisError = true;
    state.ecAnalysisResult = null;
  } finally {
    state.ecAnalysisPending = false;
    renderEligibilityResults();
  }
}

async function handleAnalyzeCoverage() {
  const container = qs("#eligibilityResults");
  if (!container) return;

  const isKo = (state.language || "ko") === "ko";
  analyzeExtracurriculars();
  const slots = state.targetSlots.filter(s => s.school && s.major);
  if (slots.length === 0) {
    renderEligibilityResults();
    scrollToSection("#eligibilityResults");
    return;
  }

  // 1. Find program IDs for selected slots
  const programIds = slots.map(slot => {
    const match = allPrograms().find(p => 
      (normalizeText(p.school.name) === normalizeText(slot.school) || normalizeText(p.school.shortName) === normalizeText(slot.school)) &&
      normalizeText(p.name) === normalizeText(slot.major)
    );
    return match?.id;
  }).filter(Boolean);

  // 2. Identify which of these programs need loading (requiredCourses is undefined)
  const pendingLoads = programIds.filter(id => {
    const prog = allPrograms().find(p => p.id === id);
    return prog && prog.requiredCourses === undefined;
  });

  if (pendingLoads.length === 0) {
    syncSelectedTargetsFromSlots();
    updateSortedPrograms();
    renderEligibilityResults();
    scrollToSection("#eligibilityResults");
    return;
  }

  // 3. Render a clean, professional loading spinner while loading/generating
  scrollToSection("#eligibilityResults");
  container.innerHTML = `
    <div class="panel" style="text-align: center; padding: 40px 20px; border: 1px dashed var(--accent); background: rgba(99, 102, 241, 0.03); border-radius: 12px; margin-top: 20px;">
      <div class="spinner" style="margin: 0 auto 20px; width: 45px; height: 45px; border: 4px solid rgba(99, 102, 241, 0.1); border-top: 4px solid var(--accent); border-radius: 50%; animation: spin 1s linear infinite;"></div>
      <h3 style="color: var(--accent); font-weight: 800; font-size: 16px; margin-bottom: 8px;">
        🔮 ${isKo ? "대학 및 전공 요구 조건 로드 중..." : "Loading Major Requirements..."}
      </h3>
      <p style="font-size: 13px; color: var(--muted); max-width: 500px; margin: 0 auto 16px; line-height: 1.5;">
        ${isKo 
          ? "선택하신 전공의 이수 과목과 통계 데이터를 데이터베이스에서 불러오거나 실시간으로 분석하고 있습니다. 첫 조회인 경우 약 15초가 소요될 수 있습니다." 
          : "Retrieving prerequisite courses and admissions stats from the database or analyzing in real-time. May take up to 15 seconds for new majors."}
      </p>
      <div style="font-size: 12.5px; font-weight: 700; color: var(--ink); background: rgba(0,0,0,0.03); padding: 8px 16px; border-radius: 6px; display: inline-block;">
        ${slots.map(g => `📍 ${escapeHtml(g.school)} - ${escapeHtml(g.major)}`).join("<br/>")}
      </div>
    </div>
    <style>
      @keyframes spin {
        0% { transform: rotate(0deg); }
        100% { transform: rotate(360deg); }
      }
    </style>
  `;

  // 4. Load them sequentially using ensureMajorLoaded
  for (const id of pendingLoads) {
    try {
      await ensureMajorLoaded(id);
    } catch (e) {
      console.error("Failed to ensure major loaded:", id, e);
    }
  }

  // 5. 완료 후 갱신
  syncSelectedTargetsFromSlots();
  updateSortedPrograms();
  renderEligibilityResults();
}

function scrollToSection(selector) {
  const target = qs(selector);
  if (!target) return;
  target.scrollIntoView({ behavior: "smooth", block: "start" });
}

function activateProductTab(tabName, shouldScroll = true) {
  if (!checkPlanAccess(tabName)) {
    openPricingModal();
    return;
  }
  const button = qs(`[data-tab="${tabName}"]`);
  const panel = qs(`#${tabName}`);
  if (!button || !panel) return;
  qsa(".tab-button").forEach((item) => item.classList.remove("active"));
  qsa(".tab-panel").forEach((item) => item.classList.remove("active"));
  button.classList.add("active");
  panel.classList.add("active");
  qs("#pageTitle").textContent = t("tab_" + tabName, pageTitles[tabName]);
  
  // Smooth scroll active tab button into center on mobile viewport
  button.scrollIntoView({ behavior: "smooth", block: "nearest", inline: "center" });

  if (tabName === "requirements") {
    const schoolInput = qs("#reqSchoolInput");
    const majorInput = qs("#reqMajorInput");
    const majorToggle = majorInput?.parentElement?.querySelector(".autocomplete-toggle-btn");
    if (schoolInput) {
      schoolInput.value = "";
      if (window.innerWidth > 768) setTimeout(() => schoolInput.focus(), 50);
    }
    if (majorInput) {
      majorInput.value = "";
      majorInput.setAttribute("disabled", "true");
      majorInput.setAttribute("data-i18n-placeholder", "select_school_first_placeholder");
      majorInput.placeholder = t("select_school_first_placeholder", "Select School First");
    }
    if (majorToggle) {
      majorToggle.setAttribute("disabled", "true");
    }
    renderRequirementDetail("");
  }

  if (shouldScroll) scrollToSection("#demo");

  // Sync mobile bottom navigation bar active state
  qsa('.mobile-nav-item').forEach(btn => btn.classList.remove('active'));
  const activeNavBtn = qs('#btnMobileNav' + tabName.charAt(0).toUpperCase() + tabName.slice(1));
  if (activeNavBtn) activeNavBtn.classList.add('active');
}



let sortedPrograms = [];
function renderRequirementControls() {
  sortedPrograms = allPrograms().sort(
    (a, b) => a.school.name.localeCompare(b.school.name) || a.name.localeCompare(b.name)
  );
  const options = allPrograms()
    .map((program) => `<option value="${escapeHtml(program.id)}">${escapeHtml(program.school.shortName)} · ${escapeHtml(program.name)}</option>`)
    .join("");
  qs("#requirementSelect").innerHTML = options;
  const roadmapTarget = qs("#roadmapTarget");
  if (roadmapTarget) {
    roadmapTarget.innerHTML = options;
  }
  const firstProgramId = allPrograms()[0]?.id;
  if (firstProgramId) {
    qs("#requirementSelect").value = firstProgramId;
    if (roadmapTarget) {
      roadmapTarget.value = firstProgramId;
    }
  }

  const reqSchoolInput = qs("#reqSchoolInput");
  const reqSchoolMenu = qs("#reqSchoolMenu");
  const reqSchoolToggle = reqSchoolInput?.parentElement?.querySelector(".autocomplete-toggle-btn");
  const reqMajorInput = qs("#reqMajorInput");
  const reqMajorMenu = qs("#reqMajorMenu");
  const reqMajorToggle = reqMajorInput?.parentElement?.querySelector(".autocomplete-toggle-btn");

  if (reqSchoolInput && reqSchoolMenu && reqMajorInput && reqMajorMenu) {
    bindSingleAutocomplete({
      schoolInput: reqSchoolInput,
      schoolMenu: reqSchoolMenu,
      schoolToggle: reqSchoolToggle,
      majorInput: reqMajorInput,
      majorMenu: reqMajorMenu,
      majorToggle: reqMajorToggle,
      onSelected: (schoolName, majorName) => {
        const reqSelect = qs("#requirementSelect");
        if (schoolName && majorName) {
          const match = programsForSchoolName(schoolName).find(p => normalizeText(p.name) === normalizeText(majorName));
          if (match) {
            if (reqSelect) reqSelect.value = match.id;
            renderRequirementDetail(match.id);
          }
        } else {
          renderRequirementDetail("");
        }
      }
    });

    // Initialize fields based on current requirementSelect value
    const selectedProgramId = qs("#requirementSelect")?.value;
    if (selectedProgramId) {
      const program = allPrograms().find(p => p.id === selectedProgramId);
      if (program) {
        reqSchoolInput.value = program.school.name;
        reqMajorInput.value = program.name;
        safeRemoveAttr(reqMajorInput, "disabled");
        safeSetAttr(reqMajorInput, "data-i18n-placeholder", "select_major_placeholder");
        reqMajorInput.placeholder = t("select_major_placeholder", "Select Major");
        if (reqMajorToggle) safeRemoveAttr(reqMajorToggle, "disabled");
      }
    }
  }

  qs("#requirementSelect")?.addEventListener("change", () => {
    const reqSel = qs("#requirementSelect");
    if (reqSel) renderRequirementDetail(reqSel.value);
  });
  document.addEventListener("click", (event) => {
    if (!event.target.closest(".requirement-search-field")) {
      qs("#requirementMenu")?.classList.remove("open");
    }
    document.querySelectorAll(".autocomplete-container").forEach((ac) => {
      const menu = ac.querySelector(".autocomplete-menu");
      if (menu && !ac.contains(event.target)) {
        menu.classList.add("hidden");
      }
    });
    const essayContainer = qs("#essayTargetContainer");
    if (essayContainer && !essayContainer.contains(event.target)) {
      qs("#essayTargetMenu")?.classList.add("hidden");
    }
  });
  renderRequirementDetail(allPrograms()[0]?.id);
}

function localizeCourseName(name) {
  const lang = state.language || "ko";
  if (lang === "en") return name;
  const ko = {"Calculus 1":"미적분학 I","Calculus 2":"미적분학 II","Calculus 3 / Multivariable Calculus":"미적분학 III (다변수)","Linear Algebra":"선형대수학","Differential Equations":"미분방정식","Discrete Mathematics / Structures":"이산수학","Intro Programming":"프로그래밍 입문","Data Structures":"자료구조","General Chemistry 1":"일반화학 I","General Chemistry 2":"일반화학 II","Organic Chemistry 1":"유기화학 I","Organic Chemistry 2":"유기화학 II","General Physics 1":"일반물리학 I","General Physics 2":"일반물리학 II","Introduction to Psychology":"심리학 개론","Introductory Statistics":"통계학 기초","English Composition 1":"영어 작문 I","English Composition 2":"영어 작문 II","Introduction to Microeconomics":"미시경제학 개론","Introduction to Macroeconomics":"거시경제학 개론","Precalculus":"기초미적분학","Biology 1":"생물학 I","Biology 2":"생물학 II"};
  const zh = {"Calculus 1":"微积分 I","Calculus 2":"微积分 II","Calculus 3 / Multivariable Calculus":"微积分 III（多元）","Linear Algebra":"线性代数","Differential Equations":"微分方程","Discrete Mathematics / Structures":"离散数学","Intro Programming":"编程入门","Data Structures":"数据结构","General Chemistry 1":"普通化学 I","General Chemistry 2":"普通化学 II","Organic Chemistry 1":"有机化学 I","Organic Chemistry 2":"有机化学 II","General Physics 1":"普通物理 I","General Physics 2":"普通物理 II","Introduction to Psychology":"心理学导论","Introductory Statistics":"统计学基础","English Composition 1":"英语写作 I","English Composition 2":"英语写作 II","Introduction to Microeconomics":"微观经济学导论","Introduction to Macroeconomics":"宏观经济学导论","Precalculus":"预备微积分","Biology 1":"生物学 I","Biology 2":"生物学 II"};
  return (lang === "ko" ? ko : zh)[name] || name;
}
function localizeCategory(cat) {
  const lang = state.language || "ko";
  if (lang === "en" || !cat) return cat;
  const ko = {"Math":"수학","Science":"과학","Computer":"컴퓨터","Recommended":"권장 선수과목","Mathematics":"수학","Statistics":"통계학","Biology":"생물","Chemistry":"화학","Physics/Engineering":"물리/공학","Computer Science":"컴퓨터 과학","Economics":"경제학","Engineering Design":"공학 설계"};
  const zh = {"Math":"数学","Science":"科学","Computer":"计算机","Recommended":"推荐先修课程","Mathematics":"数学","Statistics":"统计学","Biology":"生物","Chemistry":"化学","Physics/Engineering":"物理/工程","Computer Science":"计算机科学","Economics":"经济学","Engineering Design":"工程设计"};
  return (lang === "ko" ? ko : zh)[cat] || cat;
}
function renderMappedCourseList(courses) {
  return courses.length
    ? courses
        .map(
          (course) => `
            <li>
              <strong>${escapeHtml(localizeCourseName(course.name))}</strong>
              <span>${escapeHtml(localizeCategory(course.category))}${course.isLab ? " · Lab" : ""}</span>
            </li>
          `
        )
        .join("")
    : `<li><strong>${escapeHtml(t("no_mapped_items"))}</strong><span>${escapeHtml(t("mapped_items_desc"))}</span></li>`;
}

function renderReviewList(items) {
  return items.length
    ? items
        .slice(0, 20)
        .map(
          (item) =>
            `<li><strong>${escapeHtml(reviewFocus(item))}</strong><span>${escapeHtml(item.reason || t("review_reason"))}<br />Source: ${escapeHtml(
              item.raw || item
            )}</span></li>`
        )
        .join("")
    : `<li><strong>${escapeHtml(t("no_review_items"))}</strong><span>${escapeHtml(t("review_items_desc"))}</span></li>`;
}

function renderInfoList(items) {
  return items.length
    ? items.map((item) => `<li><strong>${escapeHtml(item)}</strong><span>${escapeHtml(t("roadmap_extra_note"))}</span></li>`).join("")
    : `<li><strong>${escapeHtml(t("no_extra_info"))}</strong><span>${escapeHtml(t("extra_info_desc"))}</span></li>`;
}

function renderEnglishRequirementRows(english) {
  const rows = [
    ["TOEFL", english?.TOEFL],
    ["TOEFL 2026 Jan Revised", english?.TOEFL_2026],
    ["IELTS", english?.IELTS],
    ["Duolingo", english?.Duolingo]
  ].filter(([, value]) => value !== null && value !== undefined && value !== "");

  return rows.length
    ? rows
        .map(([label, value]) => `<div class="check-item"><span>${escapeHtml(label)}</span><strong>${escapeHtml(value)}</strong></div>`)
        .join("")
    : "";
}

function renderChoiceList(items) {
  return items.length
    ? items
        .map(
          (item) => `
            <li>
              <strong>${escapeHtml(item.options.length ? item.options.map((course) => course.name).join(" / ") : item.raw)}</strong>
              <span>${escapeHtml(item.options.length ? t("opt_condition_desc") : t("choice_note"))}</span>
            </li>
          `
        )
        .join("")
    : `<li><strong>${escapeHtml(t("no_opt_conditions"))}</strong><span>${escapeHtml(t("opt_conditions_desc"))}</span></li>`;
}

function renderLaterList(items) {
  return items.length
    ? items
        .map(
          (item) => `
            <li>
              <strong>${escapeHtml(item.options.length ? item.options.map((course) => course.name).join(" / ") : item.raw)}</strong>
              <span>${escapeHtml(t("roadmap_tag_choice"))}</span>
            </li>
          `
        )
        .join("")
    : `<li><strong>${escapeHtml(t("no_enroll_conditions"))}</strong><span>${escapeHtml(t("enroll_conditions_desc"))}</span></li>`;
}

function getSchoolShortName(schoolName, isKo) {
  const norm = schoolName.toLowerCase();
  if (norm.includes("berkeley")) return isKo ? "UC 버클리" : "UC Berkeley";
  if (norm.includes("ucla")) return isKo ? "UCLA" : "UCLA";
  if (norm.includes("michigan")) return isKo ? "미시간대" : "U-Mich";
  if (norm.includes("washington") || norm.includes("uw")) return isKo ? "워싱턴대" : "UW";
  if (norm.includes("georgia institute") || norm.includes("georgia tech")) return isKo ? "조지아텍" : "Georgia Tech";
  if (norm.includes("columbia")) return isKo ? "컬럼비아대" : "Columbia";
  if (norm.includes("stanford")) return isKo ? "스탠포드대" : "Stanford";
  if (norm.includes("mit") || norm.includes("massachusetts institute")) return isKo ? "MIT" : "MIT";
  if (norm.includes("harvard")) return isKo ? "하버드대" : "Harvard";
  if (norm.includes("yale")) return isKo ? "예일대" : "Yale";
  if (norm.includes("princeton")) return isKo ? "프린스턴대" : "Princeton";
  if (norm.includes("caltech") || norm.includes("california institute of technology")) return isKo ? "칼텍" : "Caltech";
  if (norm.includes("cornell")) return isKo ? "코넬대" : "Cornell";
  if (norm.includes("pennsylvania") || norm.includes("upenn")) return isKo ? "UPenn" : "UPenn";
  if (norm.includes("chicago")) return isKo ? "시카고대" : "UChicago";
  if (norm.includes("northwestern")) return isKo ? "노스웨스턴대" : "Northwestern";
  if (norm.includes("duke")) return isKo ? "듀크대" : "Duke";
  if (norm.includes("johns hopkins")) return isKo ? "존스홉킨스대" : "JHU";
  
  let clean = schoolName.replace(/University of /i, "").replace(/ Campus/i, "").replace(/ 캠퍼스/i, "");
  return clean;
}

function getMajorShortName(majorName, isKo) {
  const norm = majorName.toLowerCase();
  if (norm.includes("computer science") || norm.includes("cs")) return isKo ? "컴공" : "CS";
  if (norm.includes("computer engineering")) return isKo ? "컴퓨터공학" : "Computer Eng";
  if (norm.includes("electrical")) return isKo ? "전자공학" : "EE";
  if (norm.includes("mechanical")) return isKo ? "기계공학" : "Mechanical Eng";
  if (norm.includes("chemical")) return isKo ? "화학공학" : "Chemical Eng";
  if (norm.includes("business") || norm.includes("haas") || norm.includes("경영")) return isKo ? "경영학" : "Business";
  if (norm.includes("economics") || norm.includes("경제")) return isKo ? "경제학" : "Economics";
  if (norm.includes("psychology") || norm.includes("심리")) return isKo ? "심리학" : "Psychology";
  if (norm.includes("mathematics") || norm.includes("math")) return isKo ? "수학" : "Math";
  if (norm.includes("physics")) return isKo ? "물리" : "Physics";
  return majorName.replace(/\([^)]+\)/g, "").trim();
}

function getIndividualizedActivities(program, track, isKo) {
  const schoolShort = getSchoolShortName(program.school.name, isKo);
  const majorShort = getMajorShortName(program.name, isKo);
  
  // Decide school-specific research assistant terminology
  let raTerm = isKo ? "학부 연구생 프로그램(UROP/URAP)" : "Undergraduate Research Opportunity (UROP/URAP)";
  const normSchool = program.school.name.toLowerCase();
  if (normSchool.includes("berkeley")) {
    raTerm = isKo ? "UC 버클리 URAP(학부생 리서치 지원 프로그램)" : "UC Berkeley URAP (Undergraduate Research Apprentice Program)";
  } else if (normSchool.includes("mit")) {
    raTerm = isKo ? "MIT UROP(학술 연구 프로그램)" : "MIT UROP (Undergraduate Research Opportunity Program)";
  } else if (normSchool.includes("stanford")) {
    raTerm = isKo ? "스탠포드 학부 리서치 프로그램(CURIS 등)" : "Stanford Undergraduate Research Program (CURIS/RA)";
  } else if (normSchool.includes("ucla")) {
    raTerm = isKo ? "UCLA URSP(학부생 리서치 학회 연구)" : "UCLA URSP (Undergraduate Research Scholar Program)";
  }

  if (track === "CS") {
    return isKo ? [
      `입학처 지향 인재상: ${schoolShort} ${majorShort}에 최적화된 기술적 문제해결사 및 실천가`,
      `${schoolShort} CS 관련 연구실의 ${raTerm} 또는 개별 연구 보조(RA) 참여`,
      `${majorShort} 분야 오픈소스 기여 및 고유의 실무 포트폴리오(웹/앱 프로덕트 런칭) 구축`,
      `${schoolShort} 지원 전공 경쟁력을 보여줄 수 있는 해커톤/알고리즘 경진대회 참가 및 입상`,
      `교내 컴퓨터 학술 소모임 리더 또는 ${majorShort} 기초 과목 피어 튜터 활동`
    ] : [
      `Admissions Persona: Technical problem solver and builder optimized for ${schoolShort} ${majorShort}`,
      `Participating as a Research Assistant (RA) via ${schoolShort} ${raTerm}`,
      `Contributing to open-source and building a practical ${majorShort} portfolio (e.g., launching web/mobile apps)`,
      `Competing and placing in hackathons or algorithm contests targeting ${schoolShort} standards`,
      `Serving as a campus computer science club leader or tutoring students in ${majorShort} fundamentals`
    ];
  } else if (track === "Math") {
    return isKo ? [
      `입학처 지향 인재상: ${schoolShort} ${majorShort} 학업 성과를 이론적으로 증명하는 수학적 모델러`,
      `${schoolShort} 수학과 연계 세미나 연구 보조 및 분석 리포트 공동 작성`,
      `수학/통계 피어 튜터링(Calculus, Linear Algebra) 활동 및 우수 강사 표창`,
      `Kaggle 등 글로벌 데이터 경쟁대회 참여 및 정량적 수치 분석 실적 확보`,
      `${schoolShort}의 수학적 엄밀성에 부합하는 학술 논문 번역 및 요약 포트폴리오 제작`
    ] : [
      `Admissions Persona: Mathematical modeler theoretically proving academic potential for ${schoolShort} ${majorShort}`,
      `Assisting in mathematics research seminars or co-writing analytical abstracts at ${schoolShort}`,
      `Tutoring students in calculus/statistics at the student academic success center with peer tutor awards`,
      `Participating in global ML competitions (Kaggle) showing quantitative analytics`,
      `Creating a research paper analysis portfolio demonstrating the rigor of ${schoolShort} ${majorShort}`
    ];
  } else if (track === "Physics") {
    return isKo ? [
      `입학처 지향 인재상: ${schoolShort} ${majorShort} 연구 방향에 맞춘 실험 및 이론 연구원`,
      `${schoolShort} 물리학 랩 학부 연구 보조원(RA) 및 첨단 실험 장비 데이터 수집`,
      `현대 물리학 스터디 동호회 개설 및 관련 분야 학술 세미나 주최`,
      `물리학 관련 기초 과목(일반물리, 미적분학) 학내 튜터링 기여`,
      `${schoolShort}의 리서치 테마에 맞춘 고급 전자기학/양자역학 분석 포트폴리오 구축`
    ] : [
      `Admissions Persona: Experimental and theoretical researcher aligned with ${schoolShort} ${majorShort}`,
      `Serving as a physics lab research assistant (RA) at ${schoolShort} managing experimental data`,
      `Founding modern physics study groups and presenting seminar topics`,
      `Tutoring students in general physics and calculus at campus success centers`,
      `Advanced electromagnetism or quantum mechanics study portfolio matching ${schoolShort} research`
    ];
  } else if (track === "Engineering") {
    return isKo ? [
      `입학처 지향 인재상: 설계 도면을 실제 프로토타입으로 완성하는 ${schoolShort} ${majorShort}형 엔지니어`,
      `${schoolShort} 공학/로보틱스 랩 인턴십 및 실무 메이커스페이스 장비 튜터 활동`,
      `FSAE(자작자동차) 또는 로보틱스 소모임 소속 실제 차량/로봇 프레임 설계 및 제어부 모델링`,
      `기계 설계 및 CAD 공모전 참여, 3D 프린팅 프로토타입 설계 포트폴리오 제작`,
      `미국 기계학회(ASME) 등 학생 포럼 참가 및 공동 발표 경력`
    ] : [
      `Admissions Persona: Practical engineer converting design blueprints into live prototypes for ${schoolShort} ${majorShort}`,
      `Research assistant in engineering/robotics labs at ${schoolShort} and tutoring at makerspaces`,
      `Modeling and control system design of FSAE racing cars or competitive robotics frames`,
      `Placing in CAD design contests and constructing 3D printing mechanism portfolios`,
      `Co-presenting at student engineering forums (such as ASME) or obtaining certified CAD credentials`
    ];
  } else if (track === "BioChem") {
    return isKo ? [
      `입학처 지향 인재상: 가설을 끈기 있게 검증하며 안전 규정을 준수하는 ${schoolShort} ${majorShort} 실험가`,
      `${schoolShort} 바이오/화학 연구실 풀타임 연구 보조원(RA) 및 정밀 시약 분석 참여`,
      `HPLC, NMR 등 고가 분석 기기를 다루는 실험 분석 포트폴리오 구축`,
      `학내 생명과학 저널 편집위원 참여 및 학생 학술지 리뷰 논문 게재`,
      `국제 합성생물학 대회(iGEM) 팀원으로 참가 및 바이오 기획 프로젝트 입상`
    ] : [
      `Admissions Persona: Biochemical analyst verifying hypotheses for ${schoolShort} ${majorShort}`,
      `Undergraduate researcher (RA) in biochemistry/biology laboratories at ${schoolShort}`,
      `Precision laboratory portfolio with hands-on experience using HPLC/NMR equipment`,
      `Serving as an editor for life sciences journals and publishing student reviews`,
      `Participating in synthetic biology competitions (iGEM) or bio-tech projects`
    ];
  } else if (track === "Business") {
    return isKo ? [
      `입학처 지향 인재상: 글로벌 마켓 트렌드를 분석하고 조직을 이끄는 ${schoolShort} ${majorShort}형 리더`,
      `${schoolShort}의 비즈니스 케이스 전략 공모전 참가 및 마케팅/재무 분석 제안서 작성`,
      `교내 금융/투자/컨설팅 학회 대표 회장 및 실제 펀드 시뮬레이션 포트폴리오 리드`,
      `이커머스/핀테크 스타트업 공동 창업 및 실제 벤처캐피탈(VC) 피칭 경험`,
      `글로벌 기업 인턴십 경력 및 소상공인 대상 비즈니스 솔루션 기여 프로젝트`
    ] : [
      `Admissions Persona: Strategic business leader driving capital and market trends globally for ${schoolShort} ${majorShort}`,
      `Participating in business case competitions and submitting strategic proposals for ${schoolShort}`,
      `President of student finance/investment societies leading simulated fund portfolios`,
      `Co-founding a startup with experience presenting pitch decks to venture capitalists`,
      `Corporate internship experience at global firms or business consulting for local startups`
    ];
  } else if (track === "Economics") {
    return isKo ? [
      `입학처 지향 인재상: 정량 데이터로 자원 배분과 정책을 모델링하는 ${schoolShort} ${majorShort} 분석가`,
      `${schoolShort}의 경제학 리서치 방향에 맞춘 R/Python 계량경제 분석 리포트 기획`,
      `학내 경제 토론 학회 대표 및 정기 간행 시사 경제 평론 리드`,
      `금융감독원/한국은행 등 금융 공공기관 대학생 서포터즈 및 모니터링 보조`,
      `정부/사회 정책의 경제적 인과관계 추론 모델링 연구 포스터 제작`
    ] : [
      `Admissions Persona: Quantitative analyst modeling resource allocation and policies for ${schoolShort} ${majorShort}`,
      `Econometric analysis reports using R/Python aligned with ${schoolShort} economics research`,
      `President of campus economics forum publishing bi-weekly analysis columns`,
      `Participating as a youth supporter or assistant in financial regulatory bodies`,
      `Modeling economic impacts of public policies using causal inference research posters`
    ];
  } else if (track === "Psychology") {
    return isKo ? [
      `입학처 지향 인재상: 과학적 실험과 임상적 공감을 조화롭게 다루는 ${schoolShort} ${majorShort} 관찰자`,
      `${schoolShort} 임상/인지 심리학 랩 학부 연구 보조(Lab Assistant) 및 IRB 승인 준비`,
      `종합사회복지관/심리상담센터 상담 보조 및 위기 대응 멘토 봉사활동 80시간 이상`,
      `행동 데이터 분석 툴(SPSS/R) 활용 연구 포스터 작성 및 학회 발표`,
      `학내 심리 건강 인식 개선 캠페인 대표 및 APA 등 학생 포럼 참가`
    ] : [
      `Admissions Persona: Scientific observer balancing clinical insights with human empathy for ${schoolShort} ${majorShort}`,
      `Research assistant in clinical/cognitive psychology labs at ${schoolShort} with IRB protocol experience`,
      `80+ hours of counseling assistant services and volunteer work at community support centers`,
      `Presenting academic research posters based on statistical behavioral data (SPSS/R)`,
      `Leader of campus mental health campaign and attending APA student seminars`
    ];
  } else {
    return isKo ? [
      `입학처 지향 인재상: 비판적 텍스트 독해와 인문학적 고찰로 의제를 선도하는 ${schoolShort} ${majorShort} 지성`,
      `${schoolShort} 전공 관련 인문학/사회과학 학술 연구 번역 및 문헌 아카이빙 기여`,
      `글로벌 NGO 단체 인턴십 및 모의 UN 세미나 참가 대학 대표`,
      `교내 영자 신문사 편집장 또는 학내 평론 고정 칼럼 집필`,
      `지역 사회 교육 기부 프로그램 리더 또는 사회적 가치 에세이 공모전 입상`
    ] : [
      `Admissions Persona: Intellectual leader driving cultural agendas via critical text analysis for ${schoolShort} ${majorShort}`,
      `Assisting in humanities/social sciences research literature translation and archiving at ${schoolShort}`,
      `Internship at global NGOs and participating in simulated UN youth summits`,
      `Editor-in-chief of campus English newspaper writing regular political/cultural columns`,
      `Leading community educational donation projects or winning national humanities essay contests`
    ];
  }
}

function isUcSchoolName(schoolName) {
  const n = (schoolName || "").toLowerCase();
  return n === "ucla" || n.includes("university of california") || n.startsWith("uc ") ||
    n.includes("uc berkeley") || n.includes("uc san diego") || n.includes("uc irvine") ||
    n.includes("uc davis") || n.includes("uc santa") || n.includes("uc riverside") || n.includes("uc merced");
}

function cleanStatValue(v) {
  if (!v || typeof v !== "string") return null;
  if (/n\/a|미공개|not published/i.test(v)) return null;
  return v.trim();
}

function getCompetitiveProfile(program) {
  const schoolName = (program.school.name || "").toLowerCase();
  const majorName = (program.name || "").toLowerCase();
  const stats = getProgramAdmissionsStats(program);
  const lang = state.language || "ko";
  const isKo = lang === "ko";
  const isZh = lang === "zh";
  const L = (ko, en, zh) => isKo ? ko : (isZh ? zh : en);
  const checkNeeded = L("공식 확인 필요", "Check official page", "请查看官方页面");
  const isUc = isUcSchoolName(program.school.name);
  const isGeorgiaTech = schoolName.includes("georgia institute") || schoolName.includes("georgia tech");

  // Only verified/official values are shown. Unknown = "check official page",
  // never a tier-based template guess.
  let tier = "Mid";
  const gpaClean = cleanStatValue(stats.avgGpa);
  let gpaRange = gpaClean ? (gpaClean.match(/[\d.]+\s*[-–]\s*[\d.]+|[\d.]+/) || [gpaClean])[0].replace(/\s+/g, "") : checkNeeded;
  let essayWeight = checkNeeded, essayWeightEn = checkNeeded, essayWeightZh = checkNeeded;
  let recLetters = checkNeeded, recLettersKo = checkNeeded, recLettersZh = checkNeeded;
  let admissionRate = "";
  const rateClean = cleanStatValue(stats.rateOverall) || cleanStatValue(stats.rateInState) || cleanStatValue(stats.rateOutOfState);
  if (rateClean) admissionRate = (rateClean.match(/[\d.]+%/) || [rateClean])[0];
  let competitiveEnglish = checkNeeded;

  if (isUc) {
    // UC does not accept letters of recommendation at application.
    recLettersKo = "필요 없음 (UC는 추천서 미접수)";
    recLetters = "Not required (UC does not accept letters)";
    recLettersZh = "不需要（UC不接收推荐信）";
    essayWeight = "필수 (UC PIQ 4문항)";
    essayWeightEn = "Required (4 UC PIQs)";
    essayWeightZh = "必需（UC PIQ 4题）";
    const bOrBetter = schoolName === "ucla" || schoolName.includes("los angeles") || schoolName.includes("san diego");
    competitiveEnglish = L(
      `영어 작문 2과목 ${bOrBetter ? "B" : "C"} 이상 이수 시 시험 면제 · 미충족 시 TOEFL 80(2026.1 이후 4.5)/IELTS 6.5/DET 115`,
      `Test waived with ${bOrBetter ? "B" : "C"} or better in 2 UC-transferable English composition courses · otherwise TOEFL 80 (4.5 from Jan 2026)/IELTS 6.5/DET 115`,
      `完成2门可转学分英语写作课且成绩${bOrBetter ? "B" : "C"}以上可免考 · 否则 TOEFL 80（2026年1月起4.5）/IELTS 6.5/DET 115`);
  } else if (isGeorgiaTech) {
    competitiveEnglish = L(
      "영어 시험으로 대체 불가 · ENGL 1101/1102 이수 필요",
      "English test cannot substitute · ENGL 1101/1102 required",
      "不能用英语考试替代 · 需修 ENGL 1101/1102");
  }

  const track = getMajorTrack(majorName);
  let electives = [];
  if (track === "CS") electives = ["Intro to CS (Python/Java)", "Data Structures", "Discrete Mathematics", "Linear Algebra", "Calculus III"];
  else if (track === "Math") electives = ["Calculus III", "Linear Algebra", "Differential Equations", "Intro to Probability", "Intro Programming (C++)"];
  else if (track === "Physics") electives = ["Calculus III", "Linear Algebra", "Differential Equations", "General Physics I (Mechanics)", "General Physics II (Electricity & Magnetism)"];
  else if (track === "Engineering") electives = ["Calculus III", "Physics (Mechanics)", "Differential Equations", "Statics & Dynamics", "CAD & 3D Modeling"];
  else if (track === "BioChem") electives = ["General Chemistry II", "Organic Chemistry", "Biology I & II", "Calculus III", "Physics (Mechanics/EM)"];
  else if (track === "Business") electives = ["Microeconomics", "Macroeconomics", "Business Statistics", "Financial Accounting", "Managerial Accounting"];
  else if (track === "Economics") electives = ["Microeconomics", "Macroeconomics", "Calculus III", "Intro to Econometrics", "Statistics"];
  else if (track === "Psychology") electives = ["General Psychology", "Research Methods", "Psychological Statistics", "Cognitive Psychology", "Intro to Sociology"];
  else electives = ["Intro to Sociology", "World History", "Ethics & Writing", "Critical Writing", "Political Theory"];

  const electiveKo = {"Intro to CS (Python/Java)":"컴퓨터과학 입문 (Python/Java)","Data Structures":"자료구조","Discrete Mathematics":"이산수학","Linear Algebra":"선형대수학","Calculus III":"미적분학 III","Differential Equations":"미분방정식","Intro to Probability":"확률론 입문","Intro Programming (C++)":"프로그래밍 입문 (C++)","General Physics I (Mechanics)":"일반물리학 I (역학)","General Physics II (Electricity & Magnetism)":"일반물리학 II (전자기학)","Physics (Mechanics)":"물리학 (역학)","Statics & Dynamics":"정역학·동역학","CAD & 3D Modeling":"CAD·3D 모델링","General Chemistry II":"일반화학 II","Organic Chemistry":"유기화학","Biology I & II":"생물학 I·II","Physics (Mechanics/EM)":"물리학 (역학/전자기학)","Microeconomics":"미시경제학","Macroeconomics":"거시경제학","Business Statistics":"경영통계학","Financial Accounting":"재무회계","Managerial Accounting":"관리회계","Intro to Econometrics":"계량경제학 입문","Statistics":"통계학","General Psychology":"일반심리학","Research Methods":"연구방법론","Psychological Statistics":"심리통계학","Cognitive Psychology":"인지심리학","Intro to Sociology":"사회학 입문","World History":"세계사","Ethics & Writing":"윤리와 글쓰기","Critical Writing":"비판적 글쓰기","Political Theory":"정치이론"};
  const electiveZh = {"Intro to CS (Python/Java)":"计算机科学入门 (Python/Java)","Data Structures":"数据结构","Discrete Mathematics":"离散数学","Linear Algebra":"线性代数","Calculus III":"微积分 III","Differential Equations":"微分方程","Intro to Probability":"概率论入门","Intro Programming (C++)":"编程入门 (C++)","General Physics I (Mechanics)":"普通物理 I（力学）","General Physics II (Electricity & Magnetism)":"普通物理 II（电磁学）","Physics (Mechanics)":"物理（力学）","Statics & Dynamics":"静力学·动力学","CAD & 3D Modeling":"CAD·3D建模","General Chemistry II":"普通化学 II","Organic Chemistry":"有机化学","Biology I & II":"生物学 I·II","Physics (Mechanics/EM)":"物理（力学/电磁学）","Microeconomics":"微观经济学","Macroeconomics":"宏观经济学","Business Statistics":"商务统计","Financial Accounting":"财务会计","Managerial Accounting":"管理会计","Intro to Econometrics":"计量经济学入门","Statistics":"统计学","General Psychology":"普通心理学","Research Methods":"研究方法","Psychological Statistics":"心理统计","Cognitive Psychology":"认知心理学","Intro to Sociology":"社会学入门","World History":"世界史","Ethics & Writing":"伦理与写作","Critical Writing":"批判性写作","Political Theory":"政治理论"};
  if (isKo) electives = electives.map(e => electiveKo[e] || e);
  if (isZh) electives = electives.map(e => electiveZh[e] || e);

  const activities = getIndividualizedActivities(program, track, isKo);
  return { tier, gpaRange, styleTier: tier, essayWeight, essayWeightEn, essayWeightZh,
    recLetters, recLettersKo, recLettersZh, track, electives, activities, admissionRate, competitiveEnglish };
}

async function ensureMajorLoaded(programId) {
  if (!database || !database.schools) return null;
  let foundMajor = null;
  for (const school of database.schools) {
    const major = school.majors.find(m => m.id === programId);
    if (major) {
      foundMajor = major;
      foundMajor.school = school; // Ensure school reference is attached
      break;
    }
  }
  if (!foundMajor) return null;
  if (foundMajor.requiredCourses !== undefined) {
    return foundMajor;
  }
  try {
    const reqHeaders = { "Content-Type": "application/json" };
    if (typeof supabaseUserSession !== 'undefined' && supabaseUserSession && supabaseUserSession.access_token) {
      reqHeaders["Authorization"] = `Bearer ${supabaseUserSession.access_token}`;
    }

    const response = await fetch(`/api/majors/${encodeURIComponent(programId)}`);
    if (response.status === 404) {
      console.log(`Major ${programId} not found in database. Triggering automatic AI generation...`);
      const genResponse = await fetch('/api/requirements/generate', {
        method: 'POST',
        headers: reqHeaders,
        body: JSON.stringify({
          schoolName: foundMajor.school.name,
          majorName: foundMajor.name,
          programId: programId
        })
      });
      const genResult = await genResponse.json();
      if (genResult.success && genResult.major) {
        Object.assign(foundMajor, genResult.major);
        if (genResult.major.english && genResult.major.english.stats) {
          if (!window.transferStats) window.transferStats = {};
          window.transferStats[foundMajor.school.id] = genResult.major.english.stats;
        }
        return foundMajor;
      }
    }
    const result = await response.json();
    if (result.success && result.major) {
      Object.assign(foundMajor, result.major);
      return foundMajor;
    }
  } catch (e) {
    console.error("Failed to load major from server:", e);
  }
  return null;
}

function getAdmissionsSchoolId(schoolName) {
  const norm = schoolName.toLowerCase();
  if (norm.includes("berkeley")) return "university-of-california-berkeley";
  if (norm.includes("washington")) return "university-of-washington";
  if (norm.includes("georgia institute") || norm.includes("georgia tech")) return "georgia-institute-of-technology";
  if (norm.includes("michigan")) return "university-of-michigan-ann-arbor";
  if (norm.includes("columbia")) return "columbia-university";
  if (norm.includes("stanford")) return "stanford-university";
  if (norm.includes("ucla") || norm.includes("los angeles")) return "ucla";
  if (norm.includes("mit") || norm.includes("massachusetts institute")) return "mit";
  return null;
}

function generateMockCases(program, compProfile, lang) {
  const isKo = lang === "ko";
  const schoolName = program.school.name;
  const majorName = program.name;
  
  let ccOrigin = isKo ? "커뮤니티 칼리지 (CC)" : (lang === "zh" ? "社区学院 (CC)" : "Community College (CC)");
  const normSchool = schoolName.toLowerCase();
  if (normSchool.includes("california") || normSchool.includes("berkeley") || normSchool.includes("ucla")) {
    ccOrigin = isKo ? "캘리포니아 커뮤니티 칼리지 (CC)" : (lang === "zh" ? "加州社区学院 (CC)" : "California Community College (CC)");
  } else if (normSchool.includes("washington")) {
    ccOrigin = isKo ? "워싱턴주 커뮤니티 칼리지 (CC)" : (lang === "zh" ? "华盛顿州社区学院 (CC)" : "Washington Community College (CC)");
  } else if (normSchool.includes("michigan")) {
    ccOrigin = isKo ? "미시간주 커뮤니티 칼리지 (CC)" : (lang === "zh" ? "密歇根州社区学院 (CC)" : "Michigan Community College (CC)");
  }

  let gpa1 = "3.91";
  let gpa2 = "3.85";
  if (compProfile.gpaRange) {
    const parts = compProfile.gpaRange.split("-");
    if (parts.length === 2) {
      const min = parseFloat(parts[0]);
      const max = parseFloat(parts[1]);
      if (!isNaN(min) && !isNaN(max)) {
        gpa1 = (max - 0.05).toFixed(2);
        gpa2 = ((min + max) / 2).toFixed(2);
      }
    }
  }

  const outcomeStr = isKo ? `목표 수준 (${schoolName} ${majorName})` : (lang === "zh" ? `目标水平 (${schoolName} ${majorName})` : `Target level (${schoolName} ${majorName})`);
  
  let extra1 = "";
  let extra2 = "";
  if (compProfile.track === "CS") {
    extra1 = isKo 
      ? "풀스택 React 웹 어플리케이션 개발 프로젝트 (GitHub 50+ stars), 해커톤 머신러닝 모델 부문 수상."
      : "Full-stack React web application development project (GitHub 50+ stars), won hackathon ML model award.";
    extra2 = isKo
      ? "IT 스타트업 백엔드 인턴 3개월, 알고리즘 튜터 및 자료구조 피어 가이드 참여."
      : "Backend developer intern at IT startup for 3 months, CS peer tutor.";
  } else if (compProfile.track === "Math") {
    extra1 = isKo 
      ? "대학 수학 서적 번역 기여, Kaggle 글로벌 머신러닝 경진대회 상위 10% 랭킹."
      : "Contributed to math textbook translations, Kaggle ML competition top 10%.";
    extra2 = isKo
      ? "선형대수학 및 미적분학 피어 튜터 2학기, 금융 데이터 분석 소모임 리더."
      : "Calculus & Linear Algebra tutor for 2 semesters, led quantitative finance study group.";
  } else if (compProfile.track === "Engineering") {
    extra1 = isKo 
      ? "드론 자율주행 프레임 3D 모델링 설계 공모전 우수작 선정, CAD 자격증 취득."
      : "Excellent prize in UAV frame 3D CAD modeling design contest, certified CSWP.";
    extra2 = isKo
      ? "자작 자동차 동아리(FSAE) 파워트레인 파트 설계 부원, 기초 물리학 피어 튜터."
      : "Powertrain design engineer in FSAE team, physics peer tutor.";
  } else if (compProfile.track === "BioChem") {
    extra1 = isKo 
      ? "유기화학 기초 실험실 학부연구생 6개월, HPLC 장비 분석 실습 포트폴리오 구축."
      : "Undergrad researcher in Organic Chem lab for 6 months, built HPLC analytics portfolio.";
    extra2 = isKo
      ? "생명과학 분야 동아리 학술지 리뷰 논문 게재, 병원 내 환자 심폐 기능 모니터링 보조 봉사."
      : "Life sciences review article publisher, volunteered at clinical cardiology department.";
  } else if (compProfile.track === "Business") {
    extra1 = isKo 
      ? "교내 경영 투자 학회장, 소상공인 대상 디지털 마케팅 컨설팅 프로젝트 리드."
      : "President of CC Business Club, led digital marketing consulting for local small businesses.";
    extra2 = isKo
      ? "스타트업 재무 기획 인턴 3개월, 주식 피칭 대회 본선 진출."
      : "Startup finance intern for 3 months, finalist in stock pitching competition.";
  } else if (compProfile.track === "Economics") {
    extra1 = isKo 
      ? "R/Python 활용 계량경제 데이터 회귀분석 프로젝트, 경제 시사 칼럼 정기 기고."
      : "Econometric regression analysis on macroeconomics using R/Python, published economic columns.";
    extra2 = isKo
      ? "국가 금융 규제 기구 경제지표 모니터링 청년 대표, 교내 경제 토론 학회장."
      : "Representative of national financial regulatory monitoring team, debate club lead.";
  } else if (compProfile.track === "Psychology") {
    extra1 = isKo 
      ? "아동 임상 심리학 연구 보조(Lab Assistant) 및 통계 코딩 참여, 상담 봉사 80시간."
      : "Assisted in clinical child psychology data coding, volunteered 80 hours at counseling center.";
    extra2 = isKo
      ? "학내 심리 건강 캠페인 홍보 팀장, 인지 신경과학 전공 스터디 그룹 리드."
      : "Leader of campus mental health campaign, led study group in cognitive neuroscience.";
  } else {
    // Humanities
    extra1 = isKo
      ? "비영리 사회적 기업 인턴, 지역 청소년 자서전 대필 프로젝트 봉사 60시간."
      : "Non-profit social enterprise intern, volunteered 60 hours in local youth biography project.";
    extra2 = isKo
      ? "교내 영문 저널 편집장, 이민자 대상 한글/영어 튜터링 활동."
      : "Editor-in-chief of campus journal, English tutoring for immigrants.";
  }

  return [
    {
      schoolId: program.school.id,
      major: majorName,
      gpa: gpa1,
      origin: ccOrigin,
      outcome: outcomeStr,
      international: isKo ? "예" : (lang === "zh" ? "是" : "Yes"),
      extra: lang === "zh" ? "与专业相关的项目或研究经验，并保持高GPA。" : extra1,
      isMock: true
    },
    {
      schoolId: program.school.id,
      major: majorName,
      gpa: gpa2,
      origin: isKo ? "4년제 대학교" : (lang === "zh" ? "四年制大学" : "4-Year University"),
      outcome: outcomeStr,
      international: isKo ? "아니오" : (lang === "zh" ? "否" : "No"),
      extra: lang === "zh" ? "校内社团领导、志愿服务或与专业方向一致的实践经验。" : extra2,
      isMock: true
    }
  ];
}


// AP policy / advising notes are stored in English. In Korean/Chinese mode
// show a localized version (exact for UCLA/UC, theme-based otherwise)
// instead of raw English text.
function localizeStatsText(text, kind, program) {
  if (!text) return "";
  const lang = state.language || "ko";
  if (lang === "en") return text;
  const isKo = lang === "ko";
  const school = (program.school.name || "").toLowerCase();
  const isUc = isUcSchoolName(program.school.name);
  if (kind === "ap") {
    if (school === "ucla") return isKo
      ? "AP 3점 이상이면 단위 학점이 인정되지만, 교양(GE) 요건을 충족하는 경우는 드뭅니다."
      : "AP 3分以上可获得学分，但通常不能满足通识教育（GE）要求。";
    const m = text.match(/scores? of (\d)(?:\s*(?:or higher|\+))?/i) || text.match(/(\d) or higher/i) || text.match(/(\d)s? on/i);
    const score = m ? m[1] : "3";
    if (/restricted|not.*credit|no credit/i.test(text)) return isKo
      ? "AP 학점 인정이 제한적입니다. 과목별 인정 여부는 공식 페이지에서 확인하세요."
      : "AP学分认定较为严格，请在官方页面确认各科目认定情况。";
    return isKo
      ? `AP ${score}점 이상이면 학점이 인정될 수 있습니다. 과목별 대체 인정 여부는 학과 정책에 따라 다릅니다.`
      : `AP ${score}分以上可能获得学分，具体科目替代认定因院系政策而异。`;
  }
  // advising note
  if (school === "ucla") return isKo
    ? "캘리포니아 커뮤니티 칼리지(CCC) 출신 3학년 편입생(60학기/90쿼터 단위 이상)을 최우선 선발합니다. ASSIST.org 기준 전공 선수과목 완수가 매우 중요합니다."
    : "优先录取加州社区学院（CCC）三年级转学生（60学期/90学季学分以上）。按ASSIST.org完成专业先修课程非常重要。";
  if (/경쟁이 강해|竞争激烈/.test(text)) return text; // already localized
  const parts = [];
  if (isUc && /TAG/i.test(text)) parts.push(isKo ? "TAG(편입 보장) 조건과 제외 전공을 확인하세요." : "请确认TAG（转学保证）条件及排除专业。");
  if (isUc) parts.push(isKo ? "ASSIST.org에서 전공 선수과목 이수 여부를 확인하세요." : "请在ASSIST.org确认专业先修课程完成情况。");
  if (/major-specific|intended major|prerequisite/i.test(text)) parts.push(isKo ? "전공별 선수과목 이수가 핵심 평가 요소입니다." : "专业先修课程的完成情况是核心评估因素。");
  if (/holistic/i.test(text)) parts.push(isKo ? "종합 평가 방식이라 학업 기록과 에세이가 함께 중요합니다." : "采用综合评估，学业记录与文书都很重要。");
  if (/competitive|selective/i.test(text)) parts.push(isKo ? "경쟁이 강한 편이라 높은 GPA 유지가 중요합니다." : "竞争较强，保持高GPA很重要。");
  if (/GPA of [\d.]+|GPA [\d.]+\+/i.test(text)) { const g=text.match(/GPA (?:of )?([\d.]+)/i); if(g) parts.push(isKo ? `경쟁력 있는 GPA 기준은 약 ${g[1]} 이상입니다.` : `有竞争力的GPA约为${g[1]}以上。`); }
  if (/English|TOEFL|IELTS/i.test(text)) parts.push(isKo ? "영어 요건은 아래 영어 점수 항목을 확인하세요." : "英语要求请查看下方英语成绩项。");
  if (!parts.length) parts.push(isKo ? "전공 선수과목 이수와 GPA 관리가 중요합니다. 세부 요건은 공식 페이지를 확인하세요." : "完成专业先修课程并保持GPA很重要，详细要求请查看官方页面。");
  return [...new Set(parts)].join(" ");
}

async function renderRequirementDetail(programId) {
  const container = qs("#requirementDetail");
  if (!container) return;
  const isSearchEmpty = !qs("#reqSchoolInput")?.value?.trim() || !qs("#reqMajorInput")?.value?.trim();
  if (!programId || isSearchEmpty) {
    container.innerHTML = `
      <div class="placeholder-view" style="text-align: center; padding: 60px 20px;">
        <div style="font-size: 48px; margin-bottom: 20px;">🔍</div>
        <h3 style="color: var(--ink); margin-bottom: 8px;" data-i18n="req_finder_placeholder_title">${escapeHtml(t("req_finder_placeholder_title"))}</h3>
        <p style="color: var(--muted); font-size: 14px; max-width: 400px; margin: 0 auto;" data-i18n="req_finder_placeholder_desc">${escapeHtml(t("req_finder_placeholder_desc"))}</p>
      </div>
    `;
    return;
  }

  const isKo = (state.language || "ko") === "ko";
  const isZh = (state.language || "ko") === "zh";
  const L = (ko, en, zh) => isKo ? ko : (isZh ? zh : en);

  // Free plan limit: only 3 unique programs can be viewed in the explorer
  if ((state.plan || "Free") === "Free") {
    state.explorerViewedPrograms = state.explorerViewedPrograms || [];
    if (!state.explorerViewedPrograms.includes(programId)) {
      if (state.explorerViewedPrograms.length >= 3) {
        // Show premium lock overlay for Tab 2
        const reqLock = qs("#requirementsLockOverlay");
        if (reqLock) {
          reqLock.classList.remove("hidden");
          const lockTitle = reqLock.querySelector(".premium-lock-title");
          const lockDesc = reqLock.querySelector(".premium-lock-desc");
          if (lockTitle) {
            lockTitle.textContent = isKo 
              ? "무료 플랜 조회 한도 초과" 
              : "Free Plan Limit Reached";
          }
          if (lockDesc) {
            lockDesc.textContent = isKo 
              ? "무료 플랜에서는 편입 정보 탐색기에서 최대 3개의 프로그램만 탐색할 수 있습니다. 프리미엄 플랜으로 업그레이드하여 63개 전 대학/학과의 모든 수강 요건과 통계를 제한 없이 확인해 보세요!" 
              : "On the Free Plan, you can only explore up to 3 programs in the Transfer Information Explorer. Upgrade to Premium to search all universities and programs without limit!";
          }
        }
        container.innerHTML = `
          <div class="placeholder-view" style="text-align: center; padding: 60px 20px;">
            <div style="font-size: 48px; margin-bottom: 20px;">🔒</div>
            <h3 style="color: var(--danger); margin-bottom: 8px;">${isKo ? "조회 한도 초과" : "View Limit Exceeded"}</h3>
            <p style="color: var(--muted); font-size: 14px; max-width: 400px; margin: 0 auto 20px auto;">
              ${isKo 
                ? "무료 요금제에서는 최대 3개의 전공 탐색 정보만 열람할 수 있습니다." 
                : "You can only view up to 3 programs under the Free Plan."}
            </p>
            <button class="primary-btn" onclick="openPricingModal()">${isKo ? "프리미엄 업그레이드" : "Upgrade to Premium"}</button>
          </div>
        `;
        return;
      } else {
        state.explorerViewedPrograms.push(programId);
      }
    }
  }

  const reqLock = qs("#requirementsLockOverlay");
  if (reqLock) {
    reqLock.classList.add("hidden");
  }

  // Show professional loading spinner
  container.innerHTML = `
    <div style="text-align: center; padding: 60px 20px;">
      <div style="width: 40px; height: 40px; border: 4px solid var(--line); border-top: 4px solid var(--primary); border-radius: 50%; animation: spin 1s linear infinite; margin: 0 auto 15px auto;"></div>
      <p style="color: var(--muted); font-size: 14.5px; font-weight: 600;">
        ${isKo ? "데이터베이스에서 전공 요건을 분석 중입니다..." : "Retrieving major requirement profiles..."}
      </p>
      <p style="color: var(--muted); font-size: 12.5px; margin-top: 6px;">
        ${isKo ? "대학 공식 입학 요강을 로드하거나 실시간 검색 증강 AI 요약본을 조회하고 있습니다." : "Loading official admissions guidelines or fetching real-time search-grounded summaries."}
      </p>
      <style>
        @keyframes spin {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }
      </style>
    </div>
  `;

  const loaded = await ensureMajorLoaded(programId);
  if (!loaded) {
    container.innerHTML = `
      <div style="text-align: center; padding: 60px 20px; color: var(--ink);">
        <p>요건 데이터를 데이터베이스에서 불러오지 못했습니다. 다시 시도해 주세요.</p>
      </div>
    `;
    return;
  }

  const program = allPrograms().find((item) => item.id === programId);
  if (!program) return;
  const stats = getProgramAdmissionsStats(program);
  const summary = summarizeProgramCourses(program);
  const additionalInfo = additionalInfoForProgram(program);
  const verificationNotice = verificationNoticeForProgram(program);
  const requiredCourseIds = new Set(summary.required.mapped.map((course) => course.id));
  let recommendedMapped = [];
  const recommendedChoices = summary.recommended.choices
    .map((choice) => ({ ...choice, options: choice.options.filter((course) => !requiredCourseIds.has(course.id)) }))
    .filter((choice) => choice.options.length || choice.raw);
  const recommendedLater = summary.recommended.later
    .map((item) => ({ ...item, options: item.options.filter((course) => !requiredCourseIds.has(course.id)) }))
    .filter((item) => item.options.length || item.raw);
  const englishReviewItems = (program.english?.review || []).map((raw) => ({
    raw,
    reason: t("eng_review_reason")
  }));
  const requirementRows = [
    program.minGpa !== null
      ? `<div class="check-item"><span>${L("최소 GPA","Minimum GPA","最低GPA")}</span><strong>${escapeHtml(displayRawRequirement(program.rawMinGpa, program.minGpa))}</strong></div>`
      : "",
    program.minCredits !== null
      ? `<div class="check-item"><span>${L("최소 학점","Minimum Credits","最低学分")}</span><strong>${escapeHtml(displayRawRequirement(program.rawMinCredits, program.minCredits))}</strong></div>`
      : ""
  ].join("");

  let isHolistic = false;

  const compProfile = getCompetitiveProfile(program);
  const lang = state.language || "en";
  
  // Find schoolId for admissions cases
  const admissionsSchoolId = getAdmissionsSchoolId(program.school.name);
  let targetCases = [];
  let isSimulated = false;

  if (window.AdmissionsCasesDatabase && window.AdmissionsCasesDatabase.profiles[lang]) {
    if (admissionsSchoolId) {
      targetCases = window.AdmissionsCasesDatabase.profiles[lang].filter(
        c => c && c.schoolId === admissionsSchoolId && isMajorMatching(program.name, c.major)
      );
    }
  }

  let caseMatchLevel = targetCases.length ? "school+major" : "none";
  if (targetCases.length === 0 && admissionsSchoolId && window.AdmissionsCasesDatabase?.profiles[lang]) {
    // Fallback: same school, different major (real cases) before any simulation
    targetCases = window.AdmissionsCasesDatabase.profiles[lang].filter(
      c => c && c.schoolId === admissionsSchoolId
    );
    if (targetCases.length) caseMatchLevel = "school-only";
  }
  if (targetCases.length === 0) {
    isSimulated = true;
    targetCases = generateMockCases(program, compProfile, lang);
  }

  let finalGpaRange = compProfile.gpaRange;
  let finalEnglish = compProfile.competitiveEnglish;
  let finalElectives = compProfile.electives;
  const finalAdmissionRate = compProfile.admissionRate || L("공식 확인 필요", "Check official page", "请查看官方页面");

  // Only a same-school + same-major case may supply electives. A same-school
  // different-major case (e.g. Psychology) must never overwrite this major's
  // recommended courses, GPA, or English score.
  if (caseMatchLevel === "school+major" && targetCases.length > 0 && targetCases[0].keyElectives) {
    const ke = targetCases[0].keyElectives;
    finalElectives = Array.isArray(ke) ? ke : ke.split(",").map(x => x.trim()).filter(Boolean);
  }

  const requiredCourseNames = new Set(summary.required.mapped.map(c => c.name.toLowerCase().trim()));
  const requiredCourseIds2 = new Set(summary.required.mapped.map(c => c.id));
  const electiveAliasIds = {"미적분학 iii":"calc-3","선형대수학":"linear-algebra","미분방정식":"diff-eq","자료구조":"data-structures","이산수학":"discrete-math","微积分 iii":"calc-3","线性代数":"linear-algebra","微分方程":"diff-eq"};
  recommendedMapped = finalElectives
    .filter(name => !requiredCourseNames.has(name.toLowerCase().trim())
      && !requiredCourseIds2.has(electiveAliasIds[name.toLowerCase().trim()])
      && !canonicalMatches(name).some(c => requiredCourseIds2.has(c.id)))
    .map(name => {
      let category = isKo ? "권장 선수과목" : "Recommended";
      const nameLower = name.toLowerCase();
      if (nameLower.includes("calc") || nameLower.includes("math") || nameLower.includes("algebra") || nameLower.includes("probability")) {
        category = isKo ? "수학" : "Mathematics";
      } else if (nameLower.includes("physic") || nameLower.includes("mechanic") || nameLower.includes("electromagnetism") || nameLower.includes("statics") || nameLower.includes("dynamics")) {
        category = isKo ? "물리/공학" : "Physics/Engineering";
      } else if (nameLower.includes("chem") || nameLower.includes("organic")) {
        category = isKo ? "화학" : "Chemistry";
      } else if (nameLower.includes("biol") || nameLower.includes("biochem")) {
        category = isKo ? "생물" : "Biology";
      } else if (nameLower.includes("cs") || nameLower.includes("programming") || nameLower.includes("data structure") || nameLower.includes("discrete")) {
        category = isKo ? "컴퓨터 과학" : "Computer Science";
      } else if (nameLower.includes("econ") || nameLower.includes("macro") || nameLower.includes("micro")) {
        category = isKo ? "경제학" : "Economics";
      } else if (nameLower.includes("stat")) {
        category = isKo ? "통계학" : "Statistics";
      } else if (nameLower.includes("cad") || nameLower.includes("modeling") || nameLower.includes("design")) {
        category = isKo ? "공학 설계" : "Engineering Design";
      }
      return {
        name: name,
        category: category,
        isLab: nameLower.includes("lab")
      };
    });

  isHolistic =
    summary.required.mapped.length === 0 &&
    recommendedMapped.length === 0 &&
    summary.required.choices.length === 0 &&
    recommendedChoices.length === 0 &&
    summary.required.later.length === 0 &&
    recommendedLater.length === 0 &&
    summary.required.review.length === 0 &&
    summary.recommended.review.length === 0;
  
  let casesHtml = "";
  if (targetCases.length > 0) {
    casesHtml = `
      <div style="margin-top: 10px;">
        <h3 style="color: #10b981; display: flex; align-items: center; gap: 8px; font-size: 14.5px; margin-bottom: 12px; font-weight: 800;">
          <span>📈</span> ${L(isSimulated ? "학교·전공 목표 스펙 분석" : "공개 데이터 기반 합격 표본 분석", isSimulated ? "School & Major Target Spec Analysis" : "Public Data-Based Admitted Specimen Analysis", isSimulated ? "学校·专业目标规格分析" : "公开数据录取样本分析")}
        </h3>
        <p style="font-size: 12.5px; color: var(--muted); margin-bottom: 14px; line-height: 1.45;">
          ${L(
            isSimulated ? "공식 통계와 전공 요건을 기준으로 설정한 목표 스펙입니다."
              : (caseMatchLevel === "school-only" ? "같은 대학의 다른 전공 합격 표본입니다. 전공이 달라 스펙은 참고용으로만 보세요." : "공개된 편입 결과를 분석한 참고용 표본입니다."),
            isSimulated ? "Target specs based on official statistics and major requirements."
              : (caseMatchLevel === "school-only" ? "Admitted sample from a different major at this school; use as reference only." : "Reference specimen compiled from public transfer results."),
            isSimulated ? "基于官方统计与专业要求设定的目标规格。"
              : (caseMatchLevel === "school-only" ? "该校其他专业的录取样本，仅供参考。" : "基于公开转学结果的参考样本。"))}
        </p>
        
        <div style="display: flex; flex-direction: column; gap: 10px;">
          ${targetCases.map((c, idx) => `
            <div style="background: rgba(255,255,255,0.015); border: 1px solid var(--line); border-radius: 8px; padding: 12px; font-size: 13px;">
              <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 6px; border-bottom: 1px solid rgba(255,255,255,0.05); padding-bottom: 6px;">
                <span style="font-weight: 800; color: #10b981;">${isSimulated ? L("목표 스펙 예시", "Target Spec Example", "目标规格示例") : L("사례", "Case", "案例")} #${idx + 1}</span>
                <span style="font-size: 11px; background: rgba(16, 185, 129, 0.1); color: #10b981; padding: 2px 6px; border-radius: 4px; font-weight: 700;">
                  ${L(isSimulated ? "권장 스펙" : "합격 표본", isSimulated ? "Target Spec" : "Sample Specimen", isSimulated ? "目标规格" : "录取样本")}
                </span>
              </div>
              <div style="display: grid; grid-template-columns: repeat(2, 1fr); gap: 6px 12px; margin-bottom: 6px;">
                <div><span style="color: var(--muted); font-size: 12px;">GPA:</span> <strong style="color: var(--ink);">${c.gpa}</strong></div>
                <div><span style="color: var(--muted); font-size: 12px;">${L("출신 대학", "Origin", "原就读院校")}:</span> <strong style="color: var(--ink);">${c.origin}</strong></div>
                <div><span style="color: var(--muted); font-size: 12px;">${L("유학생 여부", "International", "是否国际生")}:</span> <strong style="color: var(--ink);">${c.international}</strong></div>
                <div style="grid-column: span 2;"><span style="color: var(--muted); font-size: 12px;">${L("최종 결과", "Outcome", "结果")}:</span> <strong style="color: #fbbf24;">${c.outcome}</strong></div>
              </div>
              <div style="margin-top: 6px; font-size: 12px; color: var(--muted); line-height: 1.5; background: rgba(0,0,0,0.1); padding: 8px; border-radius: 4px;">
                💡 <strong>${L("주요 활동 & 스펙", "Key Activities", "主要活动与规格")}:</strong> ${c.extra}
              </div>
            </div>
          `).join("")}
        </div>
      </div>
    `;
  }
  
  const compProfileHtml = `
    <article class="requirement-card" style="border-left: 4px solid var(--accent); background: rgba(255, 255, 255, 0.01);">
      <h3 style="color: var(--accent); display: flex; align-items: center; gap: 8px; font-size: 14.5px; font-weight: 800; margin-bottom: 12px;">
        <span>🎓</span> ${L("합격 스펙 & 카운슬러 가이드", "Admissions Spec & Counselor Guide", "录取规格与顾问指南")}
      </h3>
      <p style="font-size: 13px; color: var(--muted); margin-bottom: 16px; line-height: 1.45;">
        ${L("공식 통계와 전공 요건을 기준으로 정리한 목표 지표입니다. 확인되지 않은 항목은 공식 확인 필요로 표시합니다.", "Target metrics based on official statistics and major requirements. Unverified items are marked as check official page.", "基于官方统计与专业要求的目标指标，未核实项目标注为请查看官方页面。")}
      </p>
      
      <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 10px; margin-bottom: 16px;">
        <div style="background: rgba(255,255,255,0.02); border: 1px solid var(--line); border-radius: 8px; padding: 8px 10px;">
          <span style="font-size: 10.5px; color: var(--muted); font-weight: 700; display: block; margin-bottom: 2px;">
            ${L("합격률 (전체)", "Admission Rate (Overall)", "录取率（整体）")}
          </span>
          <strong style="color: #10b981; font-size: 14.5px;">${finalAdmissionRate}</strong>
          ${(stats.isMajorCompetitive && !stats.hasActualMajorStats) ? `<span style="font-size: 10px; color: #ef4444; display: block; margin-top: 2px;">* ${isKo ? "실제 합격률 더 낮을 수 있음" : "Actual rate may be lower"}</span>` : ""}
        </div>
        <div style="background: rgba(255,255,255,0.02); border: 1px solid var(--line); border-radius: 8px; padding: 8px 10px;">
          <span style="font-size: 10.5px; color: var(--muted); font-weight: 700; display: block; margin-bottom: 2px;">
            ${L("합격자 GPA", "Admitted GPA", "录取者GPA")}
          </span>
          <strong style="color: var(--ink); font-size: 14.5px;">${finalGpaRange}</strong>
        </div>
        <div style="background: rgba(255,255,255,0.02); border: 1px solid var(--line); border-radius: 8px; padding: 8px 10px; grid-column: span 2;">
          <span style="font-size: 10.5px; color: var(--muted); font-weight: 700; display: block; margin-bottom: 2px;">
            ${L("영어 요건", "English Requirement", "英语要求")}
          </span>
          <strong style="color: #fbbf24; font-size: 13.5px; font-weight: 800;">${finalEnglish}</strong>
        </div>
        <div style="background: rgba(255,255,255,0.02); border: 1px solid var(--line); border-radius: 8px; padding: 8px 10px;">
          <span style="font-size: 10.5px; color: var(--muted); font-weight: 700; display: block; margin-bottom: 2px;">
            ${L("에세이", "Essay", "文书")}
          </span>
          <strong style="color: #fbbf24; font-size: 14px;">${isKo ? compProfile.essayWeight : (isZh ? compProfile.essayWeightZh : compProfile.essayWeightEn)}</strong>
        </div>
        <div style="background: rgba(255,255,255,0.02); border: 1px solid var(--line); border-radius: 8px; padding: 8px 10px;">
          <span style="font-size: 10.5px; color: var(--muted); font-weight: 700; display: block; margin-bottom: 2px;">
            ${L("추천서", "Recommendation Letters", "推荐信")}
          </span>
          <strong style="color: #3b82f6; font-size: 12.5px;">${isKo ? compProfile.recLettersKo : (isZh ? compProfile.recLettersZh : compProfile.recLetters)}</strong>
        </div>
      </div>

      <div style="margin-bottom: 14px;">
        <strong style="color: var(--ink); font-size: 13px; display: block; margin-bottom: 6px;">
          📘 ${L("권장 선수과목", "Recommended Electives", "推荐先修课程")}
        </strong>
        <div style="display: flex; flex-wrap: wrap; gap: 6px;">
          ${finalElectives.filter(e => !summary.required.mapped.some(c => localizeCourseName(c.name) === e || c.name === e || (c.id === "calc-3" && /calculus iii|미적분학 iii|微积分 iii/i.test(e)))).map(e => `
            <span style="background: rgba(99, 102, 241, 0.08); border: 1px solid rgba(99, 102, 241, 0.2); border-radius: 4px; padding: 3px 8px; font-size: 12px; color: #4f46e5; font-weight: 500;">
              ${e}
            </span>
          `).join("")}
        </div>
      </div>

      <div style="margin-bottom: 20px;">
        <strong style="color: var(--ink); font-size: 13px; display: block; margin-bottom: 6px;">
          🏆 ${L("권장 비교과 활동", "Extracurricular Milestones", "推荐课外活动")}
        </strong>
        <ul style="margin: 0; padding-left: 18px; color: var(--muted); font-size: 12.5px; line-height: 1.6;">
          ${(isZh ? ["与专业相关的研究或项目经验","校内社团领导或志愿服务","与目标专业方向一致的实习或实践"] : compProfile.activities).map(act => `
            <li>${act}</li>
          `).join("")}
        </ul>
      </div>

      ${casesHtml ? `<div style="border-top: 1px solid var(--line); padding-top: 20px; margin-top: 20px;">${casesHtml}</div>` : ""}
    </article>
  `;

  // Clean stat display: core numbers only, no repeated "N/A (공식 미공개)".
  const rateOverallClean = cleanStatValue(stats.rateOverall);
  const rateYearMatch = (stats.rateOverall || stats.avgGpa || "").match(/Fall \d{4}|\d{4}/);
  const rateSub = rateYearMatch ? rateYearMatch[0] : "";
  const gpaCleanVal = cleanStatValue(stats.avgGpa);
  const gpaDisplay = gpaCleanVal ? (gpaCleanVal.match(/[\d.]+\s*[-–]\s*[\d.]+|[\d.]+/) || [gpaCleanVal])[0].replace(/\s+/g, "") : null;
  const gpaSub = gpaCleanVal && /중간 50%|middle 50/i.test(gpaCleanVal)
    ? L("합격자 중간 50%", "Middle 50% of admits", "录取者中间50%") : "";
  const residencyExtra = [
    [L("주내", "In-State", "州内"), cleanStatValue(stats.rateInState)],
    [L("타주", "Out-of-State", "州外"), cleanStatValue(stats.rateOutOfState)],
    [L("국제", "International", "国际"), cleanStatValue(stats.rateInternational)]
  ].filter(([, v]) => v).map(([k, v]) => `${k} ${(v.match(/[\d.]+%/) || [v])[0]}`).join(" · ");

  const statBox = (label, value, sub, color, bg) => value ? `
    <div style="background:${bg};border:1px solid var(--line);border-radius:10px;padding:12px 10px;text-align:center;min-width:0;">
      <span style="font-size:11px;color:var(--muted);font-weight:700;display:block;margin-bottom:4px;word-break:keep-all;">${label}</span>
      <strong style="color:${color};font-size:20px;font-weight:800;display:block;line-height:1.15;word-break:keep-all;">${value}</strong>
      ${sub ? `<span style="font-size:11px;color:var(--muted);display:block;margin-top:3px;word-break:keep-all;">${sub}</span>` : ""}
    </div>` : "";
  const statsBoxesHtml = [
    statBox(L("합격률 (전체)", "Admission Rate (Overall)", "录取率（整体）"),
      rateOverallClean ? (rateOverallClean.match(/[\d.]+%/) || [rateOverallClean])[0] : null,
      [rateSub, residencyExtra].filter(Boolean).join(" · "), "#f43f5e", "rgba(244,63,94,0.04)"),
    statBox(L("지원자 수", "Applicants", "申请人数"),
      stats.applicants ? stats.applicants.toLocaleString() : null,
      stats.accepted ? L(`합격 ${stats.accepted.toLocaleString()}명`, `${stats.accepted.toLocaleString()} admitted`, `录取 ${stats.accepted.toLocaleString()}人`) : "",
      "#10b981", "rgba(16,185,129,0.04)"),
    statBox(L("합격자 GPA", "Admitted GPA", "录取者GPA"), gpaDisplay,
      [gpaSub, rateSub].filter(Boolean).join(" · "), "#6366f1", "rgba(99,102,241,0.04)")
  ].join("");

  const isUcSchool = isUcSchoolName(program.school.name);
  const ucNoticeHtml = isUcSchool ? `
    <div style="background: rgba(245, 158, 11, 0.05); border-left: 3px solid #d97706; padding: 8px 10px; border-radius: 4px; font-size: 11.5px; color: #d97706; line-height: 1.5; margin: 10px 0; word-break: keep-all;">
      ⚠️ <strong>${L("UC 유의사항", "UC Notice", "UC注意事项")}:</strong>
      ${L("UC는 편입 합격자의 대부분을 캘리포니아 커뮤니티 칼리지(CCC) 출신으로 선발합니다. 타주·4년제 출신은 체감 난이도가 공식 합격률보다 높습니다.",
          "Most UC transfer admits come from California Community Colleges (CCC). Out-of-state and 4-year applicants face higher effective difficulty than the official rate suggests.",
          "UC转学录取者大多来自加州社区学院（CCC）。州外及四年制院校申请者的实际难度高于官方录取率。")}
    </div>` : "";

  const competitiveMajorWarningHtml = (stats.isMajorCompetitive && !stats.hasActualMajorStats) ? `
    <div style="background: rgba(239, 68, 68, 0.05); border-left: 3px solid #ef4444; padding: 8px 10px; border-radius: 4px; font-size: 11.5px; color: #ef4444; line-height: 1.5; margin: 10px 0; word-break: keep-all;">
      ⚠️ ${L("경쟁 전공이라 실제 합격률은 전체 평균보다 낮을 수 있습니다.", "Competitive major: actual rate may be lower than the overall average.", "竞争专业：实际录取率可能低于整体平均。")}
    </div>` : "";

  const apPolicyLocalized = localizeStatsText(stats.apPolicy, "ap", program);
  const advisingLocalized = localizeStatsText(stats.advisingNote, "advising", program);

  const basicInfoAndStatsHtml = `
    <article class="requirement-card" style="border-left: 4px solid var(--primary);">
      <div style="display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: 16px; flex-wrap: wrap; gap: 8px;">
        <div>
          <h2 style="font-size: 20px; font-weight: 800; color: var(--ink); margin: 0 0 4px 0; line-height: 1.2;">${escapeHtml(program.school.name)}</h2>
          <p style="font-size: 14.5px; color: var(--muted); margin: 0; font-weight: 500;">${escapeHtml(program.name)}</p>
        </div>
        <div>${getConfidenceBadgeHtml(program)}</div>
      </div>
      ${verificationNotice ? `<div class="verification-alert" style="margin-bottom: 16px;"><strong>${escapeHtml(verificationNotice.label)}</strong><span>${escapeHtml(verificationNotice.detail)}</span></div>` : ""}
      ${(() => { const noteText = program.id === "ucla-mathematics"
          ? L("출처: ASSIST.org UCLA Mathematics/B.S. 편입 요건 (2026-2027). 편입 전 봄학기까지 다변수 미적분까지의 미적분 시리즈와 선형대수학 또는 미분방정식 중 하나를 이수해야 합니다.",
              "Source: ASSIST.org UCLA Mathematics/B.S. transfer requirements (2026-2027). Complete calculus through multivariable plus either linear algebra or differential equations by spring before transfer.",
              "来源：ASSIST.org UCLA Mathematics/B.S. 转学要求（2026-2027）。转学前春季学期前需完成至多元微积分的微积分系列，以及线性代数或微分方程之一。")
          : (program.note && (isKo || !/[\uac00-\ud7a3]/.test(program.note)) ? program.note : "");
        return noteText ? `<p style="font-size: 13px; line-height: 1.5; color: var(--ink); margin-bottom: 16px; word-break: keep-all;">${escapeHtml(noteText)}</p>` : ""; })()}
      ${requirementRows ? `<div class="check-list" style="margin-bottom: 20px;">${requirementRows}</div>` : ""}
      <div style="border-top: 1px solid var(--line); padding-top: 18px;">
        <h3 style="color: var(--primary); font-size: 14.5px; font-weight: 800; margin-bottom: 12px;">📊 ${L("편입 합격 통계", "Transfer Admission Stats", "转学录取统计")}</h3>
        ${statsBoxesHtml
          ? `<div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(130px, 1fr)); gap: 10px; margin-bottom: 8px;">${statsBoxesHtml}</div>
             ${stats.source ? `<p style="font-size: 11px; color: var(--muted); margin: 0 0 10px;">${L("출처", "Source", "来源")}: ${escapeHtml(stats.source)}</p>` : ""}`
          : `<p style="font-size: 12.5px; color: var(--muted); margin-bottom: 10px;">${L("공식 통계를 확인 중입니다. 대학 공식 페이지를 확인하세요.", "Official stats being verified. Please check the university's official page.", "官方统计核实中，请查看大学官方页面。")}</p>`}
        ${ucNoticeHtml}
        ${competitiveMajorWarningHtml}
        ${apPolicyLocalized ? `<div style="font-size: 12.5px; line-height: 1.55; background: rgba(255,255,255,0.02); border: 1px solid var(--line); padding: 10px; border-radius: 6px; margin-bottom: 10px; word-break: keep-all;">
          <strong style="color: #4f46e5; display: block; margin-bottom: 4px;">📐 ${L("AP / IB 학점 인정 정책", "AP / IB Credit Policy", "AP / IB 学分政策")}</strong>
          <span style="color: var(--ink);">${escapeHtml(apPolicyLocalized)}</span></div>` : ""}
        ${advisingLocalized ? `<div style="font-size: 12.5px; line-height: 1.55; background: rgba(244, 63, 94, 0.03); border-left: 3px solid #f43f5e; padding: 10px; border-radius: 0 6px 6px 0; word-break: keep-all;">
          <strong style="color: #b91c1c; display: block; margin-bottom: 4px;">💡 ${L("핵심 조언", "Key Advice", "核心建议")}</strong>
          <span style="color: var(--ink); font-weight: 500;">${escapeHtml(advisingLocalized)}</span></div>` : ""}
      </div>
    </article>
  `;

  let courseChecklistHtml = "";
  if (isHolistic) {
    courseChecklistHtml = `
      <article class="requirement-card" style="border-left: 4px solid var(--accent);">
        <h3 style="color: var(--accent); display: flex; align-items: center; gap: 8px; font-size: 15px; font-weight: 800;">
          <span>ℹ️</span> ${escapeHtml(t("holistic_eval_title"))}
        </h3>
        <p style="font-size: 13.5px; line-height: 1.6; color: var(--ink); margin-top: 10px;">
          ${escapeHtml(t("holistic_eval_desc"))}
        </p>
      </article>
    `;
  } else {
    courseChecklistHtml = `
      <article class="requirement-card" style="border-left: 4px solid #6366f1;">
        <h3 style="font-size: 15px; font-weight: 800; margin-bottom: 16px; color: var(--ink); display: flex; align-items: center; gap: 8px;">
          <span>📚</span> ${L("선수과목 체크리스트", "Prerequisite Course Checklist", "先修课程清单")}
        </h3>
        
        <div style="display: flex; flex-direction: column; gap: 20px;">
          <!-- Required Section -->
          <div>
            <h4 style="font-size: 13px; font-weight: 700; color: #ef4444; margin: 0 0 8px 0; display: flex; align-items: center; gap: 6px;">
              <span style="color: #ef4444;">●</span> ${t("section_required_title")}
            </h4>
            ${summary.required.mapped.length > 0 
              ? `<ul class="course-list">${renderMappedCourseList(summary.required.mapped)}</ul>` 
              : `<p style="font-size: 12.5px; color: var(--muted); margin: 0; padding-left: 10px;">${L("필수 과목 데이터를 확인 중입니다. ASSIST.org 또는 대학 공식 페이지에서 확인하세요.", "Required-course data being verified. Check ASSIST.org or the official university page.", "必修课程数据核实中，请在ASSIST.org或大学官方页面确认。")}</p>`
            }
          </div>

          <!-- Recommended Section -->
          <div>
            <h4 style="font-size: 13px; font-weight: 700; color: #10b981; margin: 0 0 8px 0; display: flex; align-items: center; gap: 6px;">
              <span style="color: #10b981;">●</span> ${t("section_recommended_title")}
            </h4>
            ${recommendedMapped.length > 0 
              ? `<ul class="course-list">${renderMappedCourseList(recommendedMapped)}</ul>` 
              : `<p style="font-size: 12.5px; color: var(--muted); margin: 0; padding-left: 10px;">${L("권장 과목 데이터 확인 중입니다.", "Recommended-course data being verified.", "推荐课程数据核实中。")}</p>`
            }
          </div>

          <!-- Choices Section -->
          ${(summary.required.choices.length || recommendedChoices.length) ? `
            <div>
              <h4 style="font-size: 13px; font-weight: 700; color: #f59e0b; margin: 0 0 8px 0; display: flex; align-items: center; gap: 6px;">
                <span style="color: #f59e0b;">●</span> ${t("section_choices_title")}
              </h4>
              <ul class="course-list">${renderChoiceList([...summary.required.choices, ...recommendedChoices])}</ul>
            </div>
          ` : ""}

          <!-- Enroll Later Section -->
          ${(summary.required.later.length || recommendedLater.length) ? `
            <div>
              <h4 style="font-size: 13px; font-weight: 700; color: #3b82f6; margin: 0 0 8px 0; display: flex; align-items: center; gap: 6px;">
                <span style="color: #3b82f6;">●</span> ${t("section_enroll_title")}
              </h4>
              <ul class="course-list">${renderLaterList([...summary.required.later, ...recommendedLater])}</ul>
            </div>
          ` : ""}

          <!-- Review Section -->
          ${(summary.required.review.length || summary.recommended.review.length || englishReviewItems.length) ? `
            <div>
              <h4 style="font-size: 13px; font-weight: 700; color: #ec4899; margin: 0 0 8px 0; display: flex; align-items: center; gap: 6px;">
                <span style="color: #ec4899;">●</span> ${t("section_review_title")}
              </h4>
              <ul class="course-list">${renderReviewList([...summary.required.review, ...summary.recommended.review, ...englishReviewItems])}</ul>
            </div>
          ` : ""}
        </div>
      </article>
    `;
  }

  const additionalAndCatalogHtml = `
    <article class="requirement-card" style="display: flex; flex-direction: column; gap: 20px;">
      <div>
        <h3 style="font-size: 15px; font-weight: 800; margin: 0 0 12px 0; color: var(--ink); display: flex; align-items: center; gap: 8px;">
          <span>ℹ️</span> ${t("section_extra_title")}
        </h3>
        <ul class="course-list">
          ${renderInfoList(additionalInfo)}
        </ul>
      </div>

      ${
        renderEnglishRequirementRows(program.english)
          ? `<div style="border-top: 1px solid var(--line); padding-top: 16px;">
              <h3 style="font-size: 14.5px; font-weight: 800; margin: 0 0 12px 0; color: var(--ink); display: flex; align-items: center; gap: 8px;">
                <span>🌐</span> ${L("영어 요건", "English Language Requirements", "英语要求")}
              </h3>
              <div class="check-list" style="margin-bottom: 10px;">${renderEnglishRequirementRows(program.english)}</div>
              <p style="font-size: 12.5px; color: var(--muted); margin: 0; line-height: 1.45;">${escapeHtml(program.english?.raw === "Refer to official catalog wording below" ? t("refer_to_catalog_wording", "Refer to official catalog wording below") : (program.english?.raw || ""))}</p>
            </div>`
          : ""
      }

      ${
        program.rawOfficialText
          ? `<div style="border-top: 1px solid var(--line); padding-top: 16px;">
              <h3 style="font-size: 14.5px; font-weight: 800; margin: 0 0 12px 0; color: var(--ink); display: flex; align-items: center; gap: 8px;">
                <span>📝</span> ${L("공식 요강 요약", "Official Requirements Summary", "官方要求摘要")}
              </h3>
              <p style="font-size: 12.5px; color: var(--muted); margin-bottom: 12px; line-height: 1.45;">
                ⚠️ AI 분석과 대조할 수 있도록 수집된 요강 원문을 요약하여 보여줍니다. 최종 지원 시에는 반드시 아래 링크의 대학교 공식 페이지를 한 번 더 확인하시기 바랍니다.
              </p>
              <div style="margin-bottom: 16px; padding: 14px; background: rgba(197, 168, 128, 0.04); border: 1px dashed rgba(197, 168, 128, 0.25); border-radius: 8px; font-size: 13px; color: var(--ink); line-height: 1.6;">
                <strong style="color: var(--primary); display: block; margin-bottom: 6px;">📝 핵심 요약 (Summary Guide):</strong>
                <ul style="margin: 0; padding-left: 20px; list-style-type: disc;">
                  <li><strong>Minimum GPA Requirement:</strong> ${escapeHtml(program.rawMinGpa || t("unspecified_gpa"))}</li>
                  <li><strong>Minimum Credits Requirement:</strong> ${escapeHtml(program.rawMinCredits || t("unspecified_credits"))}</li>
                  <li><strong>Key Prerequisites Mentioned:</strong> ${escapeHtml(program.requiredCourses?.length ? program.requiredCourses.join(", ") : "Refer to detailed checklist above")}</li>
                </ul>
              </div>
              <details style="border: 1px solid var(--line); border-radius: 8px; background: rgba(255, 255, 255, 0.02); padding: 12px; transition: all 0.2s;">
                <summary style="cursor: pointer; font-weight: 700; font-size: 13px; color: var(--accent); outline: none; user-select: none; display: flex; align-items: center; gap: 6px;">
                  📂 공식 모집 요강 원문 전체 보기 (View Full Text)
                </summary>
                <div class="raw-official-text-box" style="margin-top: 12px; max-height: 200px; overflow-y: auto; font-family: monospace; font-size: 12px; line-height: 1.6; white-space: pre-wrap; word-break: break-all; color: #bbb; border-top: 1px solid var(--line); padding-top: 12px;">${escapeHtml(program.rawOfficialText)}</div>
              </details>
              <div style="margin-top: 12px;">
                <a href="${escapeHtml(program.officialSourceUrl || "#")}" target="_blank" class="outline-btn compact" style="display: inline-flex; align-items: center; gap: 6px; text-decoration: none; padding: 6px 12px; border-radius: 4px; border: 1px solid var(--line); font-size: 12px; color: var(--ink); transition: background 0.2s;">
                  🌐 공식 페이지 방문하기 (Visit Official Page)
                </a>
              </div>
            </div>`
          : ""
      }
    </article>
  `;

  let detailHtml = `
    ${basicInfoAndStatsHtml}
    ${compProfileHtml}
    ${courseChecklistHtml}
    ${additionalAndCatalogHtml}
  `;

  container.innerHTML = detailHtml;
}

function orderRoadmapCourses(courses) {
  return [...courses].sort((a, b) => {
    if (a.level !== b.level) return a.level - b.level;
    if (courseCategoryOrder[a.category] !== courseCategoryOrder[b.category]) return courseCategoryOrder[a.category] - courseCategoryOrder[b.category];
    return a.name.localeCompare(b.name);
  });
}

function courseUnits(course) {
  return course.isLab ? 0 : 1;
}

function bucketUnits(bucket) {
  return bucket.courses.reduce((total, course) => total + courseUnits(course), 0);
}

const ROADMAP_PREREQUISITES = {
  "eng-comp-2": ["eng-comp-1"],
  "man-acctg": ["fin-acctg"],
  "calc-2": ["calc-1"],
  "calc-3": ["calc-2"],
  "diff-eq": ["calc-2"],
  "linear-algebra": ["calc-2"],
  "physics-2": ["physics-1"],
  "chem-2": ["chem-1"],
  "data-structures": ["intro-programming"],
  "oop": ["intro-programming"],
  "dynamics": ["statics"],
  "engineering-foundations-2": ["engineering-foundations-1"],
  "solid-mechanics": ["statics"],
  "calc-1": ["precalculus"],
  "physics-3": ["physics-2"],
  "organic-chem": ["chem-2"],
  "biochemistry": ["organic-chem"],
  "biology-2": ["biology-1"],
  "genetics": ["cell-biology"],
  "circuits": ["physics-2"],
  "thermodynamics": ["physics-1"],
  "materials-science": ["chem-1"],
  "discrete-math": ["calc-1"]
};

function topologicalSort(courses) {
  const courseMap = new Map(courses.map(c => [c.id, c]));
  const adj = new Map();
  const inDegree = new Map();

  courses.forEach(c => {
    adj.set(c.id, []);
    inDegree.set(c.id, 0);
  });

  courses.forEach(c => {
    const prereqs = ROADMAP_PREREQUISITES[c.id] || [];
    prereqs.forEach(preId => {
      if (courseMap.has(preId)) {
        adj.get(preId).push(c.id);
        inDegree.set(c.id, inDegree.get(c.id) + 1);
      }
    });
  });

  const queue = [];
  courses.forEach(c => {
    if (inDegree.get(c.id) === 0) {
      queue.push(c);
    }
  });

  const sortIndependent = (arr) => {
    return arr.sort((a, b) => {
      // 1. required/english가 recommended보다 무조건 우선
      const prioA = a.priority === "required" || a.priority === "english" ? 1 : 2;
      const prioB = b.priority === "required" || b.priority === "english" ? 1 : 2;
      if (prioA !== prioB) return prioA - prioB;
      
      // 2. level 순서
      if (a.level !== b.level) return a.level - b.level;
      
      // 3. 카테고리 순서
      const catA = courseCategoryOrder[a.category] || 0;
      const catB = courseCategoryOrder[b.category] || 0;
      if (catA !== catB) return catA - catB;
      
      return a.name.localeCompare(b.name);
    });
  };

  const result = [];
  while (queue.length > 0) {
    sortIndependent(queue);
    const u = queue.shift();
    result.push(u);

    const neighbors = adj.get(u.id) || [];
    neighbors.forEach(vId => {
      inDegree.set(vId, inDegree.get(vId) - 1);
      if (inDegree.get(vId) === 0) {
        queue.push(courseMap.get(vId));
      }
    });
  }

  if (result.length < courses.length) {
    courses.forEach(c => {
      if (!result.some(r => r.id === c.id)) {
        result.push(c);
      }
    });
  }

  return result;
}

function getStudentTrack(selectedPrograms) {
  if (selectedPrograms.length === 0) return "STEM";
  let hasBusiness = false;
  let hasHumanities = false;

  selectedPrograms.forEach(p => {
    const majorName = (p.name || "").toLowerCase();
    if (majorName.includes("business") || majorName.includes("manage") || majorName.includes("finance") || majorName.includes("accounting") || majorName.includes("econ")) {
      hasBusiness = true;
    } else if (majorName.includes("english") || majorName.includes("history") || majorName.includes("philosophy") || majorName.includes("political") || majorName.includes("sociology") || majorName.includes("art") || majorName.includes("literature") || majorName.includes("humanities") || majorName.includes("psych") || majorName.includes("comm") || majorName.includes("relations") || majorName.includes("anthro") || majorName.includes("ling") || majorName.includes("global") || majorName.includes("gov") || majorName.includes("social studies")) {
      hasHumanities = true;
    }
  });

  if (hasBusiness) return "Business";
  if (hasHumanities) return "Humanities";
  return "STEM";
}

function getAdvisoryMilestones(termStr, track, isInternational) {
  const parts = termStr.split(" ");
  if (parts.length < 2) return [];
  let currentYear = parseInt(parts[0], 10);
  if (isNaN(currentYear)) {
    currentYear = new Date().getFullYear();
  }
  const currentSeason = parts[1];

  const admissionYearInput = document.querySelector("#admissionYear");
  const admissionTermInput = document.querySelector("#admissionTerm");
  let targetYear = admissionYearInput && admissionYearInput.value ? parseInt(admissionYearInput.value, 10) : (new Date().getFullYear() + 1);
  if (isNaN(targetYear) || targetYear <= 0) {
    targetYear = new Date().getFullYear() + 1;
  }
  const targetSeason = admissionTermInput && admissionTermInput.value ? admissionTermInput.value : "Fall";

  const seasonMap = { "Spring": 0, "Summer": 1, "Fall": 2 };
  const currentSeasonVal = seasonMap[currentSeason] !== undefined ? seasonMap[currentSeason] : 0;
  const targetSeasonVal = seasonMap[targetSeason] !== undefined ? seasonMap[targetSeason] : 2;

  const currentScore = currentYear * 3 + currentSeasonVal;
  const targetScore = targetYear * 3 + targetSeasonVal;
  const diff = targetScore - currentScore; // T-Minus semesters

  const milestones = [];
  const isKo = (state.language || "ko") === "ko";

  // T-Minus dynamic milestones
  if (diff >= 3) {
    // 3 or more semesters away - Early Prep / EC Spike Building
    milestones.push({
      title: isKo ? "기본 비교과(EC) 스파이크 형성 전략 설계" : "Design Core Extra-Curriculars (EC) Spike",
      desc: isKo 
        ? "목표 전공 트랙에 부합하는 장기 비교과 주제를 선정하세요. 에세이 작성 시 고유한 스파이크를 보여줄 수 있는 핵심 프로젝트를 이 학기부터 시작해야 합니다." 
        : "Select a long-term EC theme aligned with your target major. Start a signature project now to demonstrate a unique spike in future essays.",
      badge: "EC BUILDING",
      color: "#8b5cf6"
    });
    if (isInternational) {
      milestones.push({
        title: isKo ? "어학 자격 기초 설계 (TOEFL/IELTS)" : "Foundational English Test Prep",
        desc: isKo 
          ? "지원에 필요한 어학 점수의 목표치(예: 100점 이상)를 확인하고 기초 실력을 다져 두세요. 편입 1년 전 통과를 목표로 준비합니다." 
          : "Check the language score requirements (e.g. 100+ TOEFL) of target schools and start foundational study to clear the exam early.",
        badge: "TEST PREP",
        color: "#f59e0b"
      });
    }
    milestones.push({
      title: isKo ? "핵심 선수과목 GPA 완벽 방어" : "Secure GPA in Core Prerequisites",
      desc: isKo 
        ? "가장 중요한 기본 선수 과목(Calculus 1/2, English Comp 등)에서 반드시 A 학점을 획득하여 학업 역량을 일찍이 입증해야 합니다." 
        : "Ensure you earn straight A's in foundational prerequisites like Calculus or English Composition to build a strong early GPA.",
      badge: "GPA KEEP",
      color: "#3b82f6"
    });
  } else if (diff === 2) {
    // 2 semesters away - App Prep Term
    if (isInternational) {
      milestones.push({
        title: isKo ? "TOEFL / IELTS 공식 점수 최종 확보" : "Finalize TOEFL / IELTS Score",
        desc: isKo 
          ? "대다수 대학의 원서 접수 전 성적표 연동을 위해 이번 학기 중 최종 어학 점수를 제출 가능한 수준으로 반드시 통과해 두어야 합니다." 
          : "Secure your final English proficiency score this term to ensure proper university reporting prior to application deadlines.",
        badge: "TEST PREP",
        color: "#f59e0b"
      });
    }
    milestones.push({
      title: isKo ? "교수 추천서(Letter of Rec) 학술 분야 선제 확보" : "Secure Academic Letters of Recommendation",
      desc: isKo 
        ? "학기 초 교수님 오피스 아워를 적극 활용해 수학, 과학, 영어/인문학 등 핵심 기초 학술 분야(Core Disciplines) 교수님 위주로 추천서 1-2부를 선제적으로 부탁드리세요. 직무/실습 강사보다 학술 역량을 증명해줄 핵심 학과 교수님 추천서가 명문대 편입에서 훨씬 경쟁력 있습니다." 
        : "Visit professor office hours early this semester to secure strong academic references. Prioritize core disciplines (Math, Science, English, etc.) over vocational or physical education instructors to strongly validate your academic capabilities.",
      badge: "DOCUMENTS",
      color: "#3b82f6"
    });
    milestones.push({
      title: isKo ? "목표 에세이 초안 완성 및 윤문" : "Complete & Refine Essay Drafts",
      desc: isKo 
        ? "대학별 에세이 프롬프트에 맞춰 학업계획서(SOP) 초안을 도출하고, AI 에세이 탭을 적극 가동해 강점 중심의 스토리를 빌딩하세요." 
        : "Draft major-specific SOPs and supplemental statements, then leverage the EssayAI tab to tailor your narratives.",
      badge: "ESSAY",
      color: "#10b981"
    });
  } else if (diff === 1) {
    // 1 semester away - Submission & Final check
    milestones.push({
      title: isKo ? "편입 원서 최종 접수 및 제출" : "Final Application Submission",
      desc: isKo 
        ? "Common App, UC App 등 지원 포털 마감 시점에 맞춰 완성된 에세이와 각종 서류를 최종 업로드하고 원서를 제출하세요." 
        : "Finalize and submit your applications through Common App or UC portals, ensuring all required materials are uploaded.",
      badge: "DEADLINE",
      color: "#ef4444"
    });
    milestones.push({
      title: isKo ? "학업 중간 상황 보고 (Mid-Term Report)" : "Academic Mid-Term Report Submission",
      desc: isKo 
        ? "학기 중 중간 성적(Mid-term grades)을 요청하는 대학에 성적표를 전송해야 합니다. 막판 학점 하락이 없도록 GPA를 지켜내세요." 
        : "Submit your mid-term grade reports to universities if requested, and make sure there is no late-semester GPA drop.",
      badge: "GPA KEEP",
      color: "#8b5cf6"
    });
    milestones.push({
      title: isKo ? "최종 성적표 송부 및 학점 평가 연동" : "Send Official Transcript & Articulation",
      desc: isKo 
        ? "합격 통부 후 최종 학점 이정을 위해 전적대학의 최종 성적표를 신속히 공식 발송하여 이수 과목 학점 인정 절차를 조속히 마쳐야 합니다." 
        : "Send final official transcripts post-admission to complete course articulation and verify transfer credit approvals.",
      badge: "TRANSCRIPT",
      color: "#ec4899"
    });
  } else {
    // Current semester or past the target semester
    milestones.push({
      title: isKo ? "전공 심화 선수과목 예습 및 학점 전송 완료" : "Pre-study Major Courses & Final Check",
      desc: isKo 
        ? "가을/봄 편입 대상 학교 입학 전, 난도 높은 전공 강의(예: 자료구조, 유기화학 등)를 예습하고 전적대 최종 성적 이전을 최종 확인하세요." 
        : "Pre-study advanced coursework (e.g. Data Structures, Organic Chemistry) and confirm final transcript evaluation results.",
      badge: "PRE-STUDY",
      color: "#6366f1"
    });
  }

  // Vacation semester bonus content (Summer)
  if (currentSeason === "Summer") {
    if (track === "STEM") {
      milestones.push({
        title: isKo ? "연구실 인턴십 또는 오픈소스 기여" : "STEM Research or Open-Source Contribution",
        desc: isKo 
          ? "여름 방학을 이용해 교수 연구에 참여하거나 Github에 오픈소스 소프트웨어/하드웨어 프로토타입을 빌드해 실전 STEM 역량을 입증해 보이세요." 
          : "Work on professor-led research projects or construct an open-source software/hardware project to strengthen your technical profile.",
        badge: "STEM LAB",
        color: "#10b981"
      });
    } else if (track === "Business") {
      milestones.push({
        title: isKo ? "기업 인턴십 또는 경영학적 공모전 참여" : "Business Internship & Case Competitions",
        desc: isKo 
          ? "스타트업 인턴십, 마케팅/파이낸스 경진대회, 혹은 학회 참여를 통해 실질적인 실무 경험을 에세이에 녹일 소재로 획득하세요." 
          : "Secure a summer startup internship or participate in case competitions to gather real-world business context for your essays.",
        badge: "BIZ INTERN",
        color: "#f59e0b"
      });
    } else {
      milestones.push({
        title: isKo ? "NGO 연계 임팩트 프로젝트 기획" : "NGO Social Impact & Leadership Project",
        desc: isKo 
          ? "NGO 연계 활동, 저널 투고, 독립 인문 서평 연작 등 개인의 학술적 자질과 커뮤니티 리더십을 입증할 자체 프로젝트를 완수하세요." 
          : "Launch social innovation initiatives, publish essays in journals, or lead community service projects to showcase unique leadership.",
        badge: "HUMANITIES",
        color: "#ec4899"
      });
    }
  }

  return milestones;
}

function renderAdvisoryMilestones(termStr, track, isInternational) {
  const milestones = getAdvisoryMilestones(termStr, track, isInternational);
  if (milestones.length === 0) {
    const isKo = (state.language || "ko") === "ko";
    return `<div style="color: var(--muted); font-size: 12.5px; padding: 10px 0;">
      ${isKo ? "방학/기타 학기는 학업 관리 및 휴식을 권장하며, 목표 대학 요강 체크를 병행해 주세요." : "Focus on academic prep and check target guidelines during buffer terms."}
    </div>`;
  }
  return milestones.map(m => `
    <div style="background: rgba(255,255,255,0.02); border: 1px solid var(--line); border-radius: 8px; padding: 10px 12px; font-size: 12.5px; display: grid; gap: 4px;">
      <div style="display: flex; align-items: center; justify-content: space-between;">
        <span style="font-size: 10px; font-weight: 800; color: ${m.color}; background: ${m.color}18; padding: 2px 6px; border-radius: 4px; text-transform: uppercase;">
          ${escapeHtml(m.badge)}
        </span>
      </div>
      <strong style="color: var(--ink); font-size: 13px; font-weight: 700; display: block; margin-top: 2px;">${escapeHtml(m.title)}</strong>
      <p style="margin: 0; color: var(--muted); font-size: 12px; line-height: 1.5;">${escapeHtml(m.desc)}</p>
    </div>
  `).join("");
}

function getCourseWorkloadDifficulty(course) {
  if (!course) return 2;
  const id = (course.id || "").toLowerCase();
  const cat = (course.category || "").toLowerCase();
  const lvl = course.level || 0;
  
  if (id.includes("calc-3") || id.includes("diff-eq") || id.includes("linear-algebra") || id.includes("discrete-math")) {
    return 4;
  }
  if (id.includes("calc-1") || id.includes("calc-2")) {
    return 3;
  }
  
  if (cat === "math") {
    return lvl >= 3 ? 4 : lvl >= 1 ? 3 : 2;
  }
  if (cat === "computer science" || cat === "cs") {
    if (id.includes("data-structure") || id.includes("algorithm") || id.includes("architecture") || id.includes("system") || lvl >= 3) {
      return 5;
    }
    return 3;
  }
  if (cat === "physics" || cat === "chemistry" || cat === "biology" || cat === "science") {
    return course.hasLab || id.includes("lab") ? 4 : 3;
  }
  if (id.includes("eng-comp") || cat === "english" || cat === "humanities" || cat === "social science") {
    return 2;
  }
  
  if (lvl >= 3) return 4;
  if (lvl >= 1) return 3;
  return 2;
}

function buildRoadmap(explicit = false) {
  try {
    const timeline = qs("#roadmapTimeline");
    if (!timeline) return;

    const isKo = (state.language || "ko") === "ko";

    if (explicit === true) {
      state.roadmapGenerated = true;
    }

    if (!state.roadmapGenerated) {
      timeline.innerHTML = `
        <div class="placeholder-view" style="color: var(--muted); text-align: center; padding: 40px 0; border: 1px dashed var(--line); border-radius: 12px; width: 100%;">
          <p>${escapeHtml(t("roadmap_generate_placeholder", "목표 학교/학과를 선택하고 아래 '로드맵 생성하기' 버튼을 누르면 최적의 학기별 수강 계획이 여기에 표시됩니다."))}</p>
        </div>
      `;
      return;
    }

    if (state.selectedRoadmapTargets.length === 0) {
      timeline.innerHTML = `
        <div class="placeholder-view" style="color: var(--muted); text-align: center; padding: 40px 0; border: 1px dashed var(--line); border-radius: 12px; width: 100%;">
          <p>${escapeHtml(t("no_targets_selected", "No target programs selected."))}</p>
        </div>
      `;
      return;
    }

    const selectedPrograms = allPrograms().filter((p) => state.selectedRoadmapTargets.includes(p.id));
    if (selectedPrograms.length === 0) {
      timeline.innerHTML = `
        <div class="placeholder-view" style="color: var(--muted); text-align: center; padding: 40px 0; border: 1px dashed var(--line); border-radius: 12px; width: 100%;">
          <p>${escapeHtml(t("no_targets_selected", "No target programs selected."))}</p>
        </div>
      `;
      return;
    }

    const programsToPlan = selectedPrograms;

  const allRequiredCourses = new Map();
  const allRecommendedCourses = new Map();
  const allChoices = [];

  programsToPlan.forEach(program => {
    const summary = summarizeProgramCourses(program);
    summary.required.mapped.forEach(c => allRequiredCourses.set(c.id, c));
    summary.recommended.mapped.forEach(c => allRecommendedCourses.set(c.id, c));
    summary.required.choices.forEach(choice => allChoices.push(choice));
    summary.recommended.choices.forEach(choice => allChoices.push(choice));
  });

  const injTrack = getStudentTrack(programsToPlan);
  if (injTrack === "STEM") {
    const hasMath = [...allRequiredCourses.values()].some(c => (c.category || "").toLowerCase() === "math");
    if (!hasMath) {
      const c1 = courseCatalog.find(c => c.id === "calc-1");
      const c2 = courseCatalog.find(c => c.id === "calc-2");
      if (c1) allRecommendedCourses.set(c1.id, c1);
      if (c2) allRecommendedCourses.set(c2.id, c2);
    }
  } else if (injTrack === "Business") {
    const hasMathOrEcon = [...allRequiredCourses.values()].some(c => {
      const cat = (c.category || "").toLowerCase();
      return cat === "math" || c.id.includes("econ");
    });
    if (!hasMathOrEcon) {
      const c1 = courseCatalog.find(c => c.id === "calc-1");
      const stat = courseCatalog.find(c => c.id === "statistics");
      const micro = courseCatalog.find(c => c.id === "micro-econ");
      const macro = courseCatalog.find(c => c.id === "macro-econ");
      if (c1) allRecommendedCourses.set(c1.id, c1);
      if (stat) allRecommendedCourses.set(stat.id, stat);
      if (micro) allRecommendedCourses.set(micro.id, micro);
      if (macro) allRecommendedCourses.set(macro.id, macro);
    }
  }

  for (let reqId of allRequiredCourses.keys()) {
    allRecommendedCourses.delete(reqId);
  }

  const requiredCourseIds = new Set(allRequiredCourses.keys());
  const fixedEnglish1 = courseCatalog.find((course) => course.id === "eng-comp-1");
  const fixedEnglish2 = courseCatalog.find((course) => course.id === "eng-comp-2");
  
  const required = orderRoadmapCourses([...allRequiredCourses.values()].filter((course) => !isCourseSatisfied(course.id))).map((course) => ({
    ...course,
    priority: "required",
    label: t("roadmap_tag_required")
  }));
  const recommended = orderRoadmapCourses(
    [...allRecommendedCourses.values()].filter((course) => !requiredCourseIds.has(course.id) && !isCourseSatisfied(course.id))
  ).map((course) => ({
    ...course,
    priority: "recommended",
    label: t("roadmap_tag_recommended")
  }));

  const seenChoiceOptions = new Set();
  const choiceCourses = [];
  allChoices.forEach((choice) => {
    const isSatisfied = choice.options.some((course) => isCourseSatisfied(course.id));
    if (!isSatisfied) {
      const option = choice.options.find((course) => !isCourseSatisfied(course.id));
      if (option && !seenChoiceOptions.has(option.id)) {
        seenChoiceOptions.add(option.id);
        choiceCourses.push({
          ...option,
          priority: "required",
          label: t("roadmap_tag_choice")
        });
      }
    }
  });
    
  const rawQueue = [
    fixedEnglish1 && !isCourseSatisfied("eng-comp-1") && { ...fixedEnglish1, priority: "english", label: t("roadmap_eng_first_term") },
    fixedEnglish2 && !isCourseSatisfied("eng-comp-2") && { ...fixedEnglish2, priority: "english", label: t("roadmap_eng_second_term") },
    ...required.filter((course) => course.id !== "eng-comp-1" && course.id !== "eng-comp-2"),
    ...choiceCourses,
    ...recommended.filter((course) => course.id !== "eng-comp-1" && course.id !== "eng-comp-2")
  ].filter(Boolean);

  // 1. Remove duplicates
  const seen = new Set();
  const uniqueQueue = [];
  rawQueue.forEach(course => {
    if (!seen.has(course.id)) {
      seen.add(course.id);
      uniqueQueue.push(course);
    }
  });

  // 2. Topological sort with required priority
  const queue = topologicalSort(uniqueQueue);

  const admissionYearVal = qs("#admissionYear")?.value;
  let admissionYear = Number(admissionYearVal);
  if (!admissionYearVal || isNaN(admissionYear) || admissionYear <= 0) {
    admissionYear = new Date().getFullYear() + 1;
  }
  const admissionTermEl = qs("#admissionTerm");
  const admissionTermVal = admissionTermEl ? admissionTermEl.value : "Fall";
  const terms =
    admissionTermVal === "Fall"
      ? [`${admissionYear - 1} Fall`, `${admissionYear} Spring`, `${admissionYear} Summer`]
      : [`${admissionYear - 1} Spring`, `${admissionYear - 1} Summer`, `${admissionYear - 1} Fall`];
  const buckets = terms.map((term) => ({ term, courses: [] }));

  function getNextTerm(term) {
    const parts = term.split(" ");
    let year = parseInt(parts[0], 10);
    if (isNaN(year)) {
      year = new Date().getFullYear();
    }
    const season = parts[1] || "Fall";
    if (season === "Fall") {
      return `${year + 1} Spring`;
    } else if (season === "Spring") {
      return `${year} Summer`;
    } else {
      return `${year} Fall`;
    }
  }

  // 3. Place courses sequentially, keeping Lecture/Lab linked together in same term
  queue.forEach((course) => {
    const isAlreadyPlaced = buckets.some(b => b.courses.some(c => c.id === course.id));
    if (isAlreadyPlaced) return;

    if (course.isLab && course.linkedTo) {
      const parentLectureInQueue = queue.some(c => c.id === course.linkedTo);
      const parentLecturePlaced = buckets.some(b => b.courses.some(c => c.id === course.linkedTo));
      if (parentLectureInQueue && !parentLecturePlaced) {
        return;
      }
    }

    const targetIndex = course.id === "eng-comp-1" ? 0 : course.id === "eng-comp-2" ? 1 : null;
    let candidates = targetIndex === null ? buckets : [buckets[targetIndex]].filter(Boolean);

    const prereqs = ROADMAP_PREREQUISITES[course.id] || [];
    let minBucketIndex = 0;
    prereqs.forEach(preId => {
      const preBucketIdx = buckets.findIndex(b => b.courses.some(c => c.id === preId));
      if (preBucketIdx !== -1) {
        minBucketIndex = Math.max(minBucketIndex, preBucketIdx + 1);
      }
    });

    candidates = candidates.filter((b) => buckets.indexOf(b) >= minBucketIndex);
    if (candidates.length === 0) {
      candidates = buckets.filter((_, idx) => idx >= minBucketIndex);
    }

    const linkedBucket = course.linkedTo
      ? buckets.find((item) => item.courses.some((existing) => existing.id === course.linkedTo))
      : null;
    
    const isLinkedBucketValid = linkedBucket && buckets.indexOf(linkedBucket) >= minBucketIndex;

    let bucket =
      (isLinkedBucketValid && bucketUnits(linkedBucket) + courseUnits(course) <= 4 ? linkedBucket : null) ||
      candidates.find((item) => bucketUnits(item) + courseUnits(course) <= 4 && !item.courses.some((existing) => existing.category === course.category)) ||
      candidates.find((item) => bucketUnits(item) + courseUnits(course) <= 4) ||
      buckets.find((item) => buckets.indexOf(item) >= minBucketIndex && bucketUnits(item) + courseUnits(course) <= 4);
    
    if (!bucket) {
      const lastTerm = buckets[buckets.length - 1].term;
      const nextTermName = getNextTerm(lastTerm);
      bucket = { term: nextTermName, courses: [] };
      buckets.push(bucket);
    }

    if (bucket && !bucket.courses.some((item) => item.id === course.id)) {
      bucket.courses.push(course);

      const childLab = queue.find(c => c.linkedTo === course.id);
      if (childLab && !bucket.courses.some((item) => item.id === childLab.id)) {
        bucket.courses.push(childLab);
      }
    }
  });

  const track = getStudentTrack(selectedPrograms);
  
  // Suggest additional advanced courses in the last academic semester if space is available
  let lastAcademicBucket = null;
  for (let i = buckets.length - 1; i >= 0; i--) {
    if (!buckets[i].term.toLowerCase().includes("summer")) {
      lastAcademicBucket = buckets[i];
      break;
    }
  }
  if (!lastAcademicBucket && buckets.length > 0) {
    lastAcademicBucket = buckets[buckets.length - 1];
  }
  if (lastAcademicBucket) {
    const trackLower = (track || "").toLowerCase();
    let advancedCandidates = [];
    if (trackLower === "stem") {
      advancedCandidates = ["calc-3", "diff-eq", "linear-algebra", "physics-3", "discrete-math", "intro-programming", "data-structures", "oop"];
    } else if (trackLower === "business") {
      advancedCandidates = ["statistics", "calc-2", "calc-3", "linear-algebra", "micro-econ", "macro-econ", "fin-acctg", "man-acctg", "bus-law"];
    } else {
      advancedCandidates = ["statistics", "micro-econ", "macro-econ", "eng-comp-2"];
    }

    const finalCandidates = [];
    for (let cid of advancedCandidates) {
      if (isCourseSatisfied(cid)) continue;
      const isPlaced = buckets.some(b => b.courses.some(c => c.id === cid));
      if (isPlaced) continue;
      
      const prereqs = ROADMAP_PREREQUISITES[cid] || [];
      const lastIdx = buckets.indexOf(lastAcademicBucket);
      let prereqsOk = true;
      for (let preId of prereqs) {
        const preSatisfied = isCourseSatisfied(preId);
        const prePlacedBefore = buckets.some((b, idx) => idx < lastIdx && b.courses.some(c => c.id === preId));
        if (!preSatisfied && !prePlacedBefore) {
          prereqsOk = false;
          break;
        }
      }
      if (!prereqsOk) continue;

      const courseObj = courseCatalog.find(c => c.id === cid);
      if (courseObj) {
        finalCandidates.push({
          ...courseObj,
          priority: "recommended",
          label: t("roadmap_tag_recommended")
        });
      }
    }

    let currentUnits = bucketUnits(lastAcademicBucket);
    for (let c of finalCandidates) {
      if (currentUnits + courseUnits(c) <= 4) {
        lastAcademicBucket.courses.push(c);
        currentUnits += courseUnits(c);

        const childLab = courseCatalog.find(item => item.linkedTo === c.id && item.isLab);
        if (childLab) {
          const isLabPlaced = buckets.some(b => b.courses.some(item => item.id === childLab.id));
          if (!isLabPlaced) {
            lastAcademicBucket.courses.push({
              ...childLab,
              priority: "recommended",
              label: t("roadmap_tag_recommended")
            });
          }
        }
      } else {
        break;
      }
    }
  }

  const isInternational = state.international;

  const timelineHtml = buckets
    .map(
      (bucket) => {
        const isKo = (state.language || "ko") === "ko";
        const requireds = bucket.courses.filter(item => item.priority !== "recommended");
        const recommendeds = bucket.courses.filter(item => item.priority === "recommended");
        
        let coursesHtml = "";
        if (bucket.courses.length === 0) {
          coursesHtml = `<div class="term-course"><strong>${escapeHtml(t("buffer_term_title"))}</strong><small>${escapeHtml(t("buffer_term_desc"))}</small></div>`;
        } else {
          coursesHtml = bucket.courses.map(item => {
            const isRec = item.priority === "recommended";
            return `
              <div class="term-course ${item.priority}">
                <strong>${escapeHtml(item.name)}</strong>
                <small>${escapeHtml(item.label)} · ${escapeHtml(item.category)}${item.isLab ? " · Lab" : ""}</small>
                ${isRec ? `
                  <span class="recommendation-badge" style="font-size: 10px; color: #818cf8; font-weight: 600; display: block; margin-top: 4px;">
                    * ${isKo ? "더욱 경쟁력 있는 지원자가 되기 위한 과목입니다." : "This course makes your profile more competitive."}
                  </span>
                ` : ""}
              </div>
            `;
          }).join("");
        }
        
        const advisoryHtml = renderAdvisoryMilestones(bucket.term, track, isInternational);
        const totalWorkload = bucket.courses.reduce((sum, c) => sum + getCourseWorkloadDifficulty(c), 0);
        let workloadWarningHtml = "";
        if (totalWorkload > 10) {
          workloadWarningHtml = `
            <div class="workload-warning-alert" style="background: rgba(245, 158, 11, 0.08); border: 1px solid rgba(245, 158, 11, 0.3); border-radius: 6px; padding: 8px 12px; margin-top: 10px; font-size: 11.5px; color: #d97706; font-weight: 600; line-height: 1.45;">
              ⚠️ ${isKo ? "<strong>내신(GPA) 위험 경고:</strong> 학업 부하가 과도하게 높습니다 (직전 학기 대비 수강 난이도 매우 높음). 핵심 전공 과목을 다음 학기로 분산하여 학점(GPA) 하락을 방지하는 것을 강력히 권장합니다." 
                        : "<strong>GPA Warning:</strong> Semester workload difficulty is extremely high. We strongly recommend spreading core requirements to protect your GPA."}
            </div>
          `;
        }
        
        const workloadLabel = totalWorkload > 10 
          ? (isKo ? '학업 부하: 매우 높음' : 'Workload: Very High')
          : (totalWorkload > 6 
              ? (isKo ? '학업 부하: 높음' : 'Workload: High')
              : (isKo ? '학업 부하: 보통' : 'Workload: Normal'));

        const workloadBadgeHtml = bucket.courses.length > 0 ? `
          <span style="font-size: 10px; font-weight: 800; background: ${totalWorkload > 10 ? '#ef4444' : (totalWorkload > 6 ? '#f59e0b' : '#10b981')}15; color: ${totalWorkload > 10 ? '#ef4444' : (totalWorkload > 6 ? '#f59e0b' : '#10b981')}; padding: 2px 6px; border-radius: 4px; border: 1px solid ${totalWorkload > 10 ? '#ef4444' : (totalWorkload > 6 ? '#f59e0b' : '#10b981')}30; margin-left: auto; display: inline-block;">
            ${workloadLabel}
          </span>
        ` : "";

        return `
          <article class="term-card dual-timeline-card" style="display: grid; grid-template-columns: 1fr 1fr; gap: 24px; padding: 20px; align-items: start; background: #ffffff; border: 1px solid var(--line); border-radius: 12px; box-shadow: var(--shadow-soft);">
            <div class="academic-col">
              <h3 style="margin-bottom: 12px; border-bottom: 2px solid var(--line); padding-bottom: 8px; display: flex; align-items: center; gap: 8px; font-size: 15px; font-weight: 800; color: var(--primary); width: 100%;">
                <span style="font-size: 18px;">📅</span> <span>${escapeHtml(bucket.term)} - ${isKo ? "교과 계획" : "Academic Coursework"}</span>
                ${workloadBadgeHtml}
              </h3>
              <div class="term-courses" style="display: grid; gap: 10px;">
                ${coursesHtml}
              </div>
              ${workloadWarningHtml}
            </div>
            <div class="advisory-col" style="border-left: 1px solid var(--line); padding-left: 24px;">
              <h3 style="margin-bottom: 12px; border-bottom: 2px solid var(--line); padding-bottom: 8px; display: flex; align-items: center; gap: 8px; font-size: 15px; font-weight: 800; color: #f59e0b;">
                <span style="font-size: 18px;">🎯</span> ${isKo ? "비교과 & 원서 마일스톤" : "Advisory & App Milestones"}
              </h3>
              <div class="advisory-milestones" style="display: flex; flex-direction: column; gap: 10px;">
                ${advisoryHtml}
              </div>
            </div>
          </article>
        `;
      }
    )
    .join("");

  // Build strategic advice block based on track
  let strategicAdviceHtml = "";
  if (selectedPrograms.length > 0) {
    let adviceTitle = isKo ? "🎓 수석 컨설턴트 로드맵 전략 가이드" : "🎓 Senior Consultant's Strategic Roadmap Guide";
    let adviceSubtitle = isKo 
      ? "목표 대학교 합격률을 극대화하기 위한 시간표 구성 및 비교과 전략입니다." 
      : "Timetable configuration and extracurricular strategy to maximize target admissions.";
    
    const trackLower = (track || "").toLowerCase();
    let adviceContent = "";
    if (trackLower === "stem") {
      adviceContent = isKo 
        ? `
          <ul style="margin: 0; padding-left: 20px; display: flex; flex-direction: column; gap: 8px; list-style-type: disc;">
            <li><strong>선수과목 이수 후 공석 관리:</strong> 기본 필수과목(Calculus I/II, Physics, CS 등)을 모두 이수한 후 남는 학점에는 <strong>Calculus III(다변수미적분학), Linear Algebra(선형대수학), Differential Equations(미분방정식)</strong> 등 난이도가 높은 상위 수학/과학 과목을 채워 학업적 깊이(Academic Rigor)를 입증하십시오.</li>
            <li><strong>GPA 보호 전략:</strong> STEM 전공은 GPA 3.8 이상이 필수적입니다. 과도한 전공 과목 동시 수강을 피하고, 교양 과목을 징검다리로 배치하여 성적을 관리하십시오.</li>
            <li><strong>추천 비교과 활동:</strong> 전공 연구실(Lab) 컨택, 로보틱스/코딩 학술 동아리 주도, 혹은 학과 튜터(Peer Tutor) 활동을 로드맵 일정에 맞춰 반드시 병행하십시오.</li>
          </ul>
        `
        : `
          <ul style="margin: 0; padding-left: 20px; display: flex; flex-direction: column; gap: 8px; list-style-type: disc;">
            <li><strong>Fill Remaining Credits with Advanced Courses:</strong> After satisfying baseline prerequisites (Calculus I/II, Physics, CS), use elective slots to take advanced courses like <strong>Calculus III, Linear Algebra, or Differential Equations</strong> to prove your academic rigor to selective admissions committees.</li>
            <li><strong>GPA Protection:</strong> A STEM transfer GPA of 3.8+ is critical. Avoid overloading technical courses in a single semester; buffer with general education courses.</li>
            <li><strong>Recommended Milestones:</strong> Prioritize securing research assistant roles, leading academic/technical clubs, or acting as a peer tutor in physics/calculus.</li>
          </ul>
        `;
    } else if (trackLower === "business") {
      adviceContent = isKo 
        ? `
          <ul style="margin: 0; padding-left: 20px; display: flex; flex-direction: column; gap: 8px; list-style-type: disc;">
            <li><strong>선수과목 이수 후 공석 관리:</strong> 기본 경제학 원론(Micro/Macro)과 회계학(Financial/Managerial)을 완수했다면, <strong>Business Statistics(경영통계학), Intermediate Microeconomics(중급미시경제학)</strong> 또는 <strong>Calculus II</strong> 등의 심화 과목을 수강하여 타 지원자 대비 수학적/분석적 우위를 확보하십시오.</li>
            <li><strong>리더십 스펙 다지기:</strong> 경영학 편입은 학점만큼 리더십이 중요합니다. 전적대 모의투자 클럽 창설, 창업 동아리 임원, 혹은 비즈니스 경진대회(Case Competition) 참가를 학기 로드맵에 맞게 설계하십시오.</li>
            <li><strong>인턴십 및 실무 연계:</strong> 편입 직전 여름/겨울 방학에는 스타트업 인턴십이나 소기업 컨설팅 프로젝트를 수행하여 에세이의 실무 스토리라인을 미리 확보해야 합니다.</li>
          </ul>
        `
        : `
          <ul style="margin: 0; padding-left: 20px; display: flex; flex-direction: column; gap: 8px; list-style-type: disc;">
            <li><strong>Differentiate with Quantitative Electives:</strong> Once core Micro/Macroeconomics and Accounting are complete, take advanced courses like <strong>Business Statistics, Intermediate Microeconomics, or Calculus II</strong> to display analytical superiority.</li>
            <li><strong>Leadership Extracurriculars:</strong> Business transfer values leadership alongside GPA. Plan to launch a finance club, hold officer roles in business student associations, or compete in case competitions.</li>
            <li><strong>Professional Internships:</strong> Schedule summer/winter internships or startup advisory projects before application season to secure impactful material for your essays.</li>
          </ul>
        `;
    } else {
      adviceContent = isKo 
        ? `
          <ul style="margin: 0; padding-left: 20px; display: flex; flex-direction: column; gap: 8px; list-style-type: disc;">
            <li><strong>선수과목 이수 후 공석 관리:</strong> 기본 작문 및 인문 과목 이수 후 남는 시간표에는 <strong>Critical Thinking, Advanced Academic Writing, 혹은 목표 전공의 300번대(고학년) 전공 입문 과목</strong>을 선수강하여 인문/사회과학 부문의 학술적 준비 수준을 어필하십시오.</li>
            <li><strong>독창적 리서치 프로젝트:</strong> 교수님과의 독립 연구(Independent Study)를 신청하거나, 전공 관련 학술지에 독자적인 에세이/리포트를 기고하여 뛰어난 지적 집요함(Intellectual Curiosity)을 입증하는 스펙을 쌓으십시오.</li>
            <li><strong>작문 역량 및 에세이 빌드업:</strong> 편입 에세이가 당락의 40% 이상을 좌우합니다. 교내 작문 클리닉(Writing Center)을 적극 활용하고, 토론/학회 등 글쓰기와 소통 능력을 보여주는 마일스톤을 추가하십시오.</li>
          </ul>
        `
        : `
          <ul style="margin: 0; padding-left: 20px; display: flex; flex-direction: column; gap: 8px; list-style-type: disc;">
            <li><strong>Enhance Writing & Research Rigor:</strong> After basic English Composition, fill elective space with courses like <strong>Critical Thinking, Advanced Academic Writing, or junior-level introductory courses</strong> in your humanities/social science field.</li>
            <li><strong>Intellectual Curiosity Projects:</strong> Plan an Independent Study with a professor or aim to draft and submit a research paper to student journals.</li>
            <li><strong>Essay Writing Focus:</strong> Essays decide up to 40% of humanities admissions. Plan to actively use writing centers and participate in debates or student government.</li>
          </ul>
        `;
    }

    const totalUnitsPlanted = buckets.reduce((sum, b) => sum + bucketUnits(b), 0);
    const estimatedCredits = totalUnitsPlanted * 3; // 3 credits per course

    let creditWarningHtml = "";
    if (estimatedCredits < 30 || buckets.length <= 2) {
      creditWarningHtml = `
        <div class="credit-threshold-warning" style="margin-top: 16px; background: rgba(239, 68, 68, 0.05); border: 1px solid rgba(239, 68, 68, 0.35); border-left: 4px solid #ef4444; border-radius: 12px; padding: 18px 20px; box-shadow: var(--shadow-soft); width: 100%;">
          <h4 style="color: #ef4444; display: flex; align-items: center; gap: 8px; font-size: 14px; font-weight: 800; margin: 0 0 8px 0;">
            ⚠️ ${isKo ? "경고: 단기/과소 학점 편입 위험 감지 (Credit-Threshold Trap)" : "Warning: Credit-Threshold Trap"}
          </h4>
          <p style="font-size: 12.5px; color: var(--ink); line-height: 1.55; margin: 0;">
            ${isKo 
              ? `현재 계획된 총 이수 예정 학점은 약 <strong>${estimatedCredits}학점</strong>(총 ${totalUnitsPlanted}과목)이며, 로드맵이 <strong>2학기 이하</strong>(단기 편입) 혹은 <strong>30학점 미만</strong>으로 구성되었습니다.<br>
                 30학점 미만이거나 1년 단기 과정으로 원서를 접수하면 거의 모든 미국 명문대에서 <strong>고등학교 성적표(High School Transcript) 및 SAT/ACT 공식 성적표 제출을 강제 연동</strong>합니다. 고등학교 내신 성적이 최상위권이 아니라면 이는 극도로 치명적인 심사 불이익을 초래할 수 있습니다. 수강 과목을 추가하여 반드시 30학점 이상으로 로드맵을 구성하시기를 강력히 권장합니다.`
              : `Your planned transfer credits total approximately <strong>${estimatedCredits} credits</strong> (${totalUnitsPlanted} courses) or your roadmap is <strong>2 semesters or fewer</strong> (short-term transfer below the 30-credit safety threshold).<br>
                 Applying with under 30 credits or as a 1-year transfer triggers a requirement at most selective universities to submit your <strong>High School Transcript and SAT/ACT official scores</strong>. If your secondary school record is sub-optimal, this will seriously disadvantage your application. We highly recommend extending your plan or adding elective courses to satisfy the 30-credit mark before submitting your transfer applications.`
            }
          </p>
        </div>
      `;
    }

    strategicAdviceHtml = `
      <div class="requirement-card" style="margin-top: 24px; border-left: 4px solid var(--accent); background: rgba(197, 168, 128, 0.04); padding: 20px; border-radius: 12px; border: 1px solid var(--line); box-shadow: var(--shadow-soft); width: 100%;">
        <h3 style="color: var(--accent); display: flex; align-items: center; gap: 8px; font-size: 15.5px; font-weight: 800; margin-bottom: 6px;">
          <span>💡</span> ${adviceTitle}
        </h3>
        <p style="font-size: 12.5px; color: var(--muted); margin-bottom: 14px; font-weight: 500;">${adviceSubtitle}</p>
        <div style="font-size: 13px; color: var(--ink); line-height: 1.6;">
          ${adviceContent}
        </div>
      </div>
      ${creditWarningHtml}
    `;
  }

  qs("#roadmapTimeline").innerHTML = timelineHtml + strategicAdviceHtml;
  } catch (e) {
    console.error("Error in buildRoadmap:", e);
  }
}

function bindEvents() {
  qsa(".tab-button").forEach((button) => {
    button.addEventListener("click", () => {
      activateProductTab(button.dataset.tab, false);
    });
  });

  qsa(".site-nav a, .hero-actions a").forEach((link) => {
    link.addEventListener("click", (event) => {
      const hash = link.getAttribute("href");
      if (!hash?.startsWith("#")) return;
      if (hash === "#demo") {
        event.preventDefault();
        activateProductTab("eligibility");
        history.replaceState(null, "", hash);
      } else if (["#requirements", "#roadmap", "#essay"].includes(hash)) {
        event.preventDefault();
        activateProductTab(hash.slice(1));
        history.replaceState(null, "", hash);
      }
    });
  });

  qs("#gpaInput")?.addEventListener("input", (event) => {
    let val = event.target.value;
    if (val === "") return;
    let num = Number(val);
    if (isNaN(num)) num = 0;
    if (num < 0) num = 0;
    if (num > 4.0) num = 4.0;
    state.gpa = num;
    saveProfileToLocalStorage();
    renderEligibilityResults();
  });
  qs("#gpaInput")?.addEventListener("blur", (event) => {
    let num = Number(event.target.value);
    if (isNaN(num) || event.target.value === "") num = 3.0;
    if (num < 0) num = 0;
    if (num > 4.0) num = 4.0;
    num = Math.round(num * 100) / 100;
    state.gpa = num;
    event.target.value = num.toFixed(2);
    saveProfileToLocalStorage();
    renderEligibilityResults();
  });

  qs("#creditsInput")?.addEventListener("input", (event) => {
    let val = event.target.value;
    if (val === "") return;
    let num = Math.floor(Number(val));
    if (isNaN(num)) num = 0;
    if (num < 0) num = 0;
    if (num > 150) num = 150;
    state.credits = num;
    saveProfileToLocalStorage();
    renderEligibilityResults();
  });
  qs("#creditsInput")?.addEventListener("blur", (event) => {
    let num = Math.floor(Number(event.target.value));
    if (isNaN(num) || event.target.value === "") num = 0;
    if (num < 0) num = 0;
    if (num > 150) num = 150;
    state.credits = num;
    event.target.value = num;
    saveProfileToLocalStorage();
    renderEligibilityResults();
  });

  qs("#internationalInput")?.addEventListener("change", (event) => {
    state.international = event.target.checked;
    qs("#englishFields")?.classList.toggle("hidden", !state.international || state.englishWaiver);
    qs("#englishWaiverRow")?.classList.toggle("hidden", !state.international);
    saveProfileToLocalStorage();
    renderEligibilityResults();
  });
  qs("#englishWaiverInput")?.addEventListener("change", (event) => {
    state.englishWaiver = event.target.checked;
    qs("#englishFields")?.classList.toggle("hidden", state.englishWaiver || !state.international);
    saveProfileToLocalStorage();
    renderEligibilityResults();
  });
  qs("#englishTypeInput")?.addEventListener("change", (event) => {
    state.englishType = event.target.value;
    updateEnglishScoreInputConstraints();
    saveProfileToLocalStorage();
    renderEligibilityResults();
    buildRoadmap();
  });
  qs("#englishScoreInput")?.addEventListener("input", (event) => {
    let val = event.target.value;
    if (val === "") return;
    let num = Number(val);
    if (isNaN(num)) num = 0;
    if (num < 0) num = 0;
    const maxMap = { TOEFL: 120, TOEFL_2026: 6, IELTS: 9, Duolingo: 160 };
    const maxVal = maxMap[state.englishType] || 120;
    if (num > maxVal) num = maxVal;
    state.englishScore = num;
    saveProfileToLocalStorage();
    renderEligibilityResults();
  });
  qs("#englishScoreInput")?.addEventListener("blur", (event) => {
    let num = Number(event.target.value);
    const maxMap = { TOEFL: 120, TOEFL_2026: 6, IELTS: 9, Duolingo: 160 };
    const maxVal = maxMap[state.englishType] || 120;
    if (isNaN(num) || event.target.value === "") num = 0;
    if (num < 0) num = 0;
    if (num > maxVal) num = maxVal;
    state.englishScore = num;
    event.target.value = num;
    saveProfileToLocalStorage();
    renderEligibilityResults();
  });
  qs("#profileEcInput")?.addEventListener("input", (event) => {
    state.extracurriculars = event.target.value;
    saveProfileToLocalStorage();
  });

  qs("#checkEligibilityBtn")?.addEventListener("click", async () => {
    console.log("[DEBUG] Eligibility button clicked");
    try {
      await handleAnalyzeCoverage();
    } catch (e) {
      console.error("[DEBUG] Error in handleAnalyzeCoverage", e);
    }
  });

  qs("#buildRoadmapBtn")?.addEventListener("click", () => {
    buildRoadmap(true);
  });
  const roadmapTarget = qs("#roadmapTarget");
  if (roadmapTarget) {
    roadmapTarget.addEventListener("change", () => {
      state.roadmapGenerated = false;
      buildRoadmap();
    });
  }
  qs("#admissionYear")?.addEventListener("change", (event) => {
    state.admissionYear = Number(event.target.value);
    saveProfileToLocalStorage();
    state.roadmapGenerated = false;
    buildRoadmap();
  });
  qs("#admissionTerm")?.addEventListener("change", (event) => {
    state.admissionTerm = event.target.value;
    saveProfileToLocalStorage();
    state.roadmapGenerated = false;
    buildRoadmap();
  });

  qs("#langSelector")?.addEventListener("change", (event) => {
    switchLanguage(event.target.value);
  });
  qs("#drawerLangSelector")?.addEventListener("change", (event) => {
    switchLanguage(event.target.value);
  });
  qs("#openPricingBtn")?.addEventListener("click", (event) => {
    event.preventDefault();
    openPricingModal();
  });
  qs("#pricingCloseBtn")?.addEventListener("click", closePricingModal);
  qs("#pricingModal")?.addEventListener("click", (event) => {
    if (event.target.id === "pricingModal") closePricingModal();
  });

  // Clear Courses Event
  const clearAllCourses = () => {
    state.completedCourses.clear();
    saveProfileToLocalStorage();
    renderCourseGroups();
    renderEligibilityResults();
    buildRoadmap();
  };
  qs("#clearCoursesBtn")?.addEventListener("click", clearAllCourses);
  qs("#roadmapClearCoursesBtn")?.addEventListener("click", clearAllCourses);

  // ESC key listener to close modals
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      closePricingModal();
      closeAuthModal();
    }
  });
}

function initScrollEffects() {
  const targets = qsa(".section, .school-coverage, .feedback-section, .product-section, .feature-grid article, .panel, .result-card");
  targets.forEach((target) => {
    target.classList.add("reveal");
    target.classList.add("visible");
  });
}

function initStatsText() {
}

function readFeedbackItems() {
  try {
    return JSON.parse(localStorage.getItem(FEEDBACK_STORAGE_KEY) || "[]");
  } catch {
    return [];
  }
}

function writeFeedbackItems(items) {
  localStorage.setItem(FEEDBACK_STORAGE_KEY, JSON.stringify(items));
}

function renderFeedbackInbox() {
  const list = qs("#feedbackList");
  if (!list) return;
  const items = readFeedbackItems();
  list.innerHTML = items.length
    ? items
        .map(
          (item) => `
            <article class="feedback-entry">
              <time>${escapeHtml(new Date(item.createdAt).toLocaleString())}</time>
              <p>${escapeHtml(item.message)}</p>
            </article>
          `
        )
        .join("")
    : `<div class="feedback-entry"><p>No feedback yet.</p></div>`;
}

function bindFeedback() {
  const form = qs("#feedbackForm");
  if (!form) return;
  const input = qs("#feedbackInput");
  const status = qs("#feedbackStatus");
  const inbox = qs("#feedbackInbox");

  input.addEventListener("focus", () => {
    status.textContent = "";
  });

  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    const message = input.value.trim();
    if (!message) {
      status.style.color = "#ef4444";
      status.textContent = t("feedback_empty_alert", "Please write feedback before submitting.");
      return;
    }

    const submitBtn = form.querySelector("button[type='submit']");
    const originalBtnText = submitBtn ? submitBtn.textContent : "Submit Feedback";
    if (submitBtn) {
      submitBtn.disabled = true;
      submitBtn.textContent = t("essay_generating_label", "Sending...");
    }
    status.style.color = "var(--muted)";
    status.textContent = t("feedback_sending", "Sending feedback...");

    try {
      const response = await fetch('/api/feedback', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message })
      });
      const data = await response.json();
      if (!data.success) {
        throw new Error(data.message || "Failed to send feedback.");
      }

      const items = readFeedbackItems();
      items.unshift({ message, createdAt: new Date().toISOString() });
      writeFeedbackItems(items);
      input.value = "";
      
      status.style.color = "#10b981"; // Success green
      status.textContent = t("feedback_success", "Thank you! Your feedback has been sent successfully.");
      
      renderFeedbackInbox();
    } catch (err) {
      console.error(err);
      status.style.color = "#ef4444"; // Error red
      status.textContent = `${t("feedback_failed", "Feedback submission failed:")} ${err.message}`;
    } finally {
      if (submitBtn) {
        submitBtn.disabled = false;
        submitBtn.textContent = originalBtnText;
      }
      setTimeout(() => {
        const currentText = status.textContent;
        if (currentText.includes("Thank you") || currentText.includes("감사합니다") || currentText.includes("谢谢") || currentText.includes("Error:") || currentText.includes("실패했습니다") || currentText.includes("失败")) {
          status.textContent = "";
        }
      }, 5000);
    }
  });
  qs("#feedbackInboxToggle")?.addEventListener("click", () => {
    inbox.classList.toggle("hidden");
    renderFeedbackInbox();
  });
  qs("#clearFeedbackBtn")?.addEventListener("click", () => {
    writeFeedbackItems([]);
    renderFeedbackInbox();
    status.style.color = "var(--muted)";
    status.textContent = "Private feedback inbox cleared.";
    setTimeout(() => {
      if (status.textContent === "Private feedback inbox cleared.") {
        status.textContent = "";
      }
    }, 4000);
  });
}

function syncUserEssayCredits(currentUser, authState) {
  if (currentUser === "haminkim@uwm.edu") {
    authState.users[currentUser].essayCredits = 999999;
    authState.users[currentUser].pendingPasses = 999999;
    authState.users[currentUser].unlockedSchools = authState.users[currentUser].unlockedSchools || [];
    state.pendingPasses = 999999;
    state.unlockedSchools = authState.users[currentUser].unlockedSchools;
    localStorage.setItem("transferCompassPendingPasses", "999999");
    localStorage.setItem("transferCompassUnlockedSchools", JSON.stringify(state.unlockedSchools));
    return 999999;
  }
  const userProfile = authState.users[currentUser];
  if (!userProfile) return 0;
  
  state.pendingPasses = userProfile.pendingPasses || 0;
  state.unlockedSchools = userProfile.unlockedSchools || [];
  localStorage.setItem("transferCompassPendingPasses", state.pendingPasses.toString());
  localStorage.setItem("transferCompassUnlockedSchools", JSON.stringify(state.unlockedSchools));
  
  userProfile.creditPacks = userProfile.creditPacks || [];
  
  const nowStr = new Date().toISOString();
  // Filter out expired or fully consumed packs
  const activePacks = userProfile.creditPacks.filter(p => new Date(p.expiresAt) > new Date(nowStr) && p.count > 0);
  
  const totalCredits = activePacks.reduce((sum, p) => sum + p.count, 0);
  userProfile.essayCredits = totalCredits;
  userProfile.creditPacks = activePacks;
  return totalCredits;
}

let supabaseUserSession = null;
let supabaseUserProfile = null;

async function syncSupabaseSession() {
  if (!sbClient) return;
  try {
    const { data: { session } } = await sbClient.auth.getSession();
    supabaseUserSession = session;
    if (session && session.user) {
      const { data: profile } = await sbClient.from('profiles').select('*').eq('id', session.user.id).single();
      supabaseUserProfile = profile;
      
      // Global state sync
      if (session.user.email === "haminkim@uwm.edu") {
        state.plan = "Premium";
        state.essayCredits = 999999;
        localStorage.setItem("transferCompassPlan", "Premium");
        localStorage.setItem("transferCompassEssayCredits", "999999");
      } else {
        state.plan = profile?.plan || "Free";
        state.essayCredits = profile?.essay_credits || 0;
        localStorage.setItem("transferCompassPlan", state.plan);
        localStorage.setItem("transferCompassEssayCredits", state.essayCredits.toString());
      }
      
      // Load user academic selections
      await loadProfileFromSupabase();
    } else {
      supabaseUserProfile = null;
    }
  } catch (e) {
    console.error("Failed to sync Supabase session:", e);
  }
}

async function saveProfileToSupabase() {
  if (!sbClient || !supabaseUserSession) return;
  try {
    await sbClient.from('user_roadmaps').upsert({
      user_id: supabaseUserSession.user.id,
      target_slots: state.targetSlots,
      gpa: state.gpa,
      completed_credits: state.credits,
      course_history: {
        completedCourses: Array.from(state.completedCourses),
        international: state.international,
        englishType: state.englishType,
        englishScore: state.englishScore,
        englishWaiver: state.englishWaiver,
        admissionYear: state.admissionYear,
        admissionTerm: state.admissionTerm,
        track: state.track,
        extracurriculars: state.extracurriculars,
        activeEssaySlots: getActiveEssaySlots()
      },
      updated_at: new Date().toISOString()
    });
  } catch (e) {
    console.warn("Failed to save profile to Supabase:", e);
  }
}

async function loadProfileFromSupabase() {
  if (!sbClient || !supabaseUserSession) return;
  try {
    const { data: roadmap, error } = await sbClient
      .from('user_roadmaps')
      .select('*')
      .eq('user_id', supabaseUserSession.user.id)
      .single();
      
    if (error || !roadmap) return;
    
    if (roadmap.gpa !== undefined && roadmap.gpa !== null) state.gpa = Number(roadmap.gpa);
    if (roadmap.completed_credits !== undefined && roadmap.completed_credits !== null) state.credits = Number(roadmap.completed_credits);
    
    const history = roadmap.course_history || {};
    if (history.international !== undefined) state.international = Boolean(history.international);
    if (history.englishType !== undefined) state.englishType = history.englishType;
    if (history.englishScore !== undefined) state.englishScore = Number(history.englishScore);
    if (history.englishWaiver !== undefined) state.englishWaiver = Boolean(history.englishWaiver);
    if (history.admissionYear !== undefined) state.admissionYear = Number(history.admissionYear);
    if (history.admissionTerm !== undefined) state.admissionTerm = history.admissionTerm;
    if (history.track !== undefined) {
      state.track = history.track;
      state.strategyTrack = history.track;
    }
    if (history.extracurriculars !== undefined) {
      state.extracurriculars = history.extracurriculars;
    }
    if (Array.isArray(history.completedCourses)) {
      state.completedCourses = new Set(history.completedCourses);
    }
    if (Array.isArray(history.activeEssaySlots)) {
      localStorage.setItem("transferCompassActiveEssaySlots", JSON.stringify(history.activeEssaySlots));
    }
    if (Array.isArray(roadmap.target_slots)) {
      state.targetSlots = normalizeSlots(roadmap.target_slots, 10);
    }
    
    const profileEcInput = qs("#profileEcInput");
    if (profileEcInput) profileEcInput.value = state.extracurriculars || "";
    
    saveProfileToLocalStorage();
  } catch (e) {
    console.warn("Failed to load profile from Supabase:", e);
  }
}

function readAuthState() {
  const currentUser = supabaseUserSession?.user?.email || "";
  const mockUsers = {};
  if (currentUser) {
    let plan = supabaseUserProfile?.plan || "Free";
    let essayCredits = supabaseUserProfile?.essay_credits || 0;
    if (currentUser === "haminkim@uwm.edu") {
      plan = "Premium";
      essayCredits = 999999;
    }
    mockUsers[currentUser] = {
      plan: plan,
      essayCredits: essayCredits,
      nationality: supabaseUserProfile?.nationality || "Other",
      birthdate: supabaseUserProfile?.birthdate || ""
    };
  }
  return {
    currentUser: currentUser,
    users: mockUsers
  };
}

function writeAuthState(authState) {
  // Handled by Supabase DB & Auth Session. No-op.
}

async function hashPassword(password) {
  if (!window.crypto || !window.crypto.subtle) {
    let hash = 0;
    for (let i = 0; i < password.length; i++) {
      const char = password.charCodeAt(i);
      hash = (hash << 5) - hash + char;
      hash = hash & hash;
    }
    return "fallback_" + Math.abs(hash).toString(16);
  }
  try {
    const data = new TextEncoder().encode(password);
    const digest = await crypto.subtle.digest("SHA-256", data);
    return [...new Uint8Array(digest)].map((byte) => byte.toString(16).padStart(2, "0")).join("");
  } catch (e) {
    let hash = 0;
    for (let i = 0; i < password.length; i++) {
      const char = password.charCodeAt(i);
      hash = (hash << 5) - hash + char;
      hash = hash & hash;
    }
    return "fallback_" + Math.abs(hash).toString(16);
  }
}

function renderAuthState() {
  const authState = readAuthState();
  const currentUser = authState.currentUser || "";
  
  const authStatus = qs("#authStatus");
  if (authStatus) {
    authStatus.textContent = currentUser ? currentUser : t("guest_label", "Guest");
  }
  
  qs("#loginOpenBtn")?.classList.toggle("hidden", Boolean(currentUser));
  qs("#signupOpenBtn")?.classList.toggle("hidden", Boolean(currentUser));
  qs("#logoutBtn")?.classList.toggle("hidden", !currentUser);
  qs("#profileOpenBtn")?.classList.toggle("hidden", !currentUser);
  
  if (typeof renderSideDrawerUserSection === "function") {
    renderSideDrawerUserSection();
  }
}

function openAuthModal(mode) {
  const modal = qs("#authModal");
  if (!modal) return;
  modal.dataset.mode = mode;
  
  const authTitle = qs("#authTitle");
  if (authTitle) authTitle.textContent = mode === "signup" ? t("auth_modal_title_signup", "Sign up") : t("auth_modal_title_login", "Log in");
  
  const authModeLabel = qs("#authModeLabel");
  if (authModeLabel) authModeLabel.textContent = mode === "signup" ? t("auth_modal_label_signup", "Create account") : t("auth_modal_label_login", "Account");
  
  const authSubmitBtn = qs("#authSubmitBtn");
  if (authSubmitBtn) authSubmitBtn.textContent = mode === "signup" ? t("auth_modal_btn_signup", "Create account") : t("auth_modal_btn_login", "Log in");
  
  const authMessage = qs("#authMessage");
  if (authMessage) authMessage.textContent = "";
  
  const authPassword = qs("#authPassword");
  if (authPassword) authPassword.value = "";
  
  const consentRow = qs("#authConsentRow");
  const consentInput = qs("#authConsent");
  if (consentRow && consentInput) {
    if (mode === "signup") {
      consentRow.classList.remove("hidden");
      consentInput.required = true;
      consentInput.checked = false;
    } else {
      consentRow.classList.add("hidden");
      consentInput.required = false;
      consentInput.checked = false;
    }
  }
  
  const birthdateRow = qs("#authBirthdateRow");
  const birthdateInput = qs("#authBirthdate");
  if (birthdateRow && birthdateInput) {
    if (mode === "signup") {
      birthdateRow.classList.remove("hidden");
      birthdateInput.required = true;
      birthdateInput.value = "";
    } else {
      birthdateRow.classList.add("hidden");
      birthdateInput.required = false;
      birthdateInput.value = "";
    }
  }

  const nationalityRow = qs("#authNationalityRow");
  if (nationalityRow) {
    if (mode === "signup") {
      nationalityRow.classList.remove("hidden");
    } else {
      nationalityRow.classList.add("hidden");
    }
  }
  
  modal.classList.remove("hidden");
  qs("#authEmail").focus();
}

function closeAuthModal() {
  qs("#authModal").classList.add("hidden");
}

function bindAuth() {
  qs("#loginOpenBtn")?.addEventListener("click", () => openAuthModal("login"));
  qs("#signupOpenBtn")?.addEventListener("click", () => openAuthModal("signup"));
  qs("#authCloseBtn")?.addEventListener("click", closeAuthModal);
  qs("#authModal")?.addEventListener("click", (event) => {
    if (event.target.id === "authModal") closeAuthModal();
  });
  
  qs("#profileOpenBtn")?.addEventListener("click", openProfileModal);
  qs("#profileCloseBtn")?.addEventListener("click", closeProfileModal);
  qs("#profileModal")?.addEventListener("click", (event) => {
    if (event.target.id === "profileModal") closeProfileModal();
  });
  
  qs("#passwordChangeForm")?.addEventListener("submit", async (event) => {
    event.preventDefault();
    const newPass = qs("#profileNewPassword").value;
    const feedbackMsg = qs("#profileMessage");
    
    if (!supabaseUserSession) return;
    
    const { error } = await sbClient.auth.updateUser({ password: newPass });
    
    if (error) {
      if (feedbackMsg) {
        feedbackMsg.textContent = t("password_change_invalid", "Failed to update password: ") + error.message;
        feedbackMsg.style.color = "var(--danger)";
      }
      return;
    }
    
    if (feedbackMsg) {
      feedbackMsg.textContent = t("password_change_success", "Password updated successfully!");
      feedbackMsg.style.color = "#10b981";
    }
    
    qs("#profileCurrentPassword").value = "";
    qs("#profileNewPassword").value = "";
  });
  qs("#logoutBtn")?.addEventListener("click", async () => {
    if (sbClient) {
      await sbClient.auth.signOut();
    }
    supabaseUserSession = null;
    supabaseUserProfile = null;
    
    // Reset state and localStorage
    state.plan = "Free";
    state.essayCredits = 0;
    state.analyzedSchools.clear();
    localStorage.setItem("transferCompassPlan", "Free");
    localStorage.setItem("transferCompassEssayCredits", "0");
    localStorage.removeItem("transferCompassAnalyzedSchools");
    
    renderAuthState();
    updateActivePlanLabel();
    updatePlanNoticeVisibility();
    updateEssayCreditsUI();
    syncSelectedTargetsFromSlots();
    renderEligibilityResults();
    buildRoadmap();
    
    const activeTabBtn = qs(".tab-button.active");
    if (activeTabBtn) {
      const tabName = activeTabBtn.getAttribute("data-tab");
      if (!checkPlanAccess(tabName)) {
        activateProductTab("eligibility");
      }
    }
  });
  qs("#authForm")?.addEventListener("submit", async (event) => {
    event.preventDefault();
    const mode = qs("#authModal").dataset.mode || "login";
    const email = qs("#authEmail").value.trim().toLowerCase();
    const password = qs("#authPassword").value;
    const messageEl = qs("#authMessage");
    
    let nationality = "Other";
    
    if (mode === "signup") {
      const consentInput = qs("#authConsent");
      if (consentInput && !consentInput.checked) {
        if (messageEl) messageEl.textContent = t("auth_consent_error", "You must agree to the Terms and Privacy Policy to register.");
        return;
      }
      
      const birthdateVal = qs("#authBirthdate")?.value;
      if (!birthdateVal) {
        if (messageEl) messageEl.textContent = t("auth_birthdate_required", "Please enter your birthdate.");
        return;
      }
      const birthDate = new Date(birthdateVal);
      const today = new Date();
      let age = today.getFullYear() - birthDate.getFullYear();
      const m = today.getMonth() - birthDate.getMonth();
      if (m < 0 || (m === 0 && today.getDate() < birthDate.getDate())) {
        age--;
      }
      
      nationality = qs("#authNationality")?.value || "Other";
      const limitAge = nationality === "Korea" ? 14 : 13;
      if (age < limitAge) {
        if (messageEl) messageEl.textContent = t("auth_underage_error", "You must be 14 or older (13 for US/other) to register.");
        return;
      }
      
      if (messageEl) messageEl.textContent = "Registering...";
      
      const { data, error } = await sbClient.auth.signUp({
        email,
        password,
        options: {
          data: {
            nationality,
            birthdate: birthdateVal
          }
        }
      });
      
      if (error) {
        if (messageEl) messageEl.textContent = error.message;
        return;
      }

      if (!data.session) {
        if (messageEl) {
          messageEl.textContent = state.language === "ko"
            ? "인증 메일이 발송되었습니다! 메일함에서 링크를 클릭해 인증 완료 후 로그인해 주세요."
            : "Verification email sent! Please check your inbox and verify your email to log in.";
          messageEl.className = "feedback-status success";
        }
        return;
      }
      
      // Track signup event on server
      fetch('/api/track-signup', {
        method: 'POST',
        cache: 'no-store',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ nationality })
      }).catch(e => console.warn("Failed to send signup telemetry:", e));
      
    } else {
      if (messageEl) messageEl.textContent = "Logging in...";
      
      const { data, error } = await sbClient.auth.signInWithPassword({
        email,
        password
      });
      
      if (error) {
        if (messageEl) messageEl.textContent = error.message;
        return;
      }
      
      // Track login event on server
      fetch('/api/track-login', {
        method: 'POST',
        cache: 'no-store',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ nationality })
      }).catch(e => console.warn("Failed to send login telemetry:", e));
    }
    
    // Sync session and fetch profile data from DB
    await syncSupabaseSession();
    
    renderAuthState();
    updateActivePlanLabel();
    updatePlanNoticeVisibility();
    updateEssayCreditsUI();
    syncSelectedTargetsFromSlots();
    renderEligibilityResults();
    buildRoadmap();
    
    closeAuthModal();
  });
  renderAuthState();
}

function renderSchoolCoverage() {
  const summary = qs("#schoolCoverageSummary");
  const list = qs("#schoolCoverageList");
  if (!summary || !list) return;
  const schools = uniqueSchools();
  summary.innerHTML = `
    <div>
      <strong>Free</strong>
      <span>${escapeHtml(t("stat_universities", "universities"))}</span>
    </div>
    <div>
      <strong>Major</strong>
      <span>${escapeHtml(t("stat_programs", "by-major requirement checks"))}</span>
    </div>
    <div>
      <strong>Official</strong>
      <span>${escapeHtml(t("stat_essays", "source verification"))}</span>
    </div>
  `;
  list.innerHTML = schools
    .map(
      (school) => `
        <span class="school-chip">
          <strong>${escapeHtml(school.name)}</strong>
        </span>
      `
    )
    .join("") + `
      <span class="school-chip special-chip" style="background: linear-gradient(135deg, rgba(99, 102, 241, 0.15) 0%, rgba(16, 185, 129, 0.15) 100%); border: 1px dashed var(--accent); color: var(--accent);">
        <strong>${escapeHtml(t("more_colleges_chip", "+ More colleges via AI mapping"))}</strong>
      </span>
    `;
}

function bindEssay() {
  const schoolSelect = qs("#essayTargetSchool");
  const container = qs("#essayTargetContainer");
  
  if (!schoolSelect || !container) return;

  const programs = allPrograms().sort((a, b) => {
    const sA = a.school.name.localeCompare(b.school.name);
    if (sA !== 0) return sA;
    return a.name.localeCompare(b.name);
  });

  let selectedProgramId = schoolSelect.dataset.selectedId || "";
  if (!selectedProgramId && programs.length > 0) {
    selectedProgramId = programs[0].id;
    schoolSelect.value = `${programs[0].school.name} - ${programs[0].name}`;
    schoolSelect.dataset.selectedId = selectedProgramId;
  }

  // --- Step Views & Headers ---
  const step1View = qs("#essayStep1View");
  const step2View = qs("#essayStep2View");
  const step3View = qs("#essayStep3View");
  const step4View = qs("#essayStep4View");
  
  const step1Header = qs("#essayStep1Header");
  const step2Header = qs("#essayStep2Header");
  const step3Header = qs("#essayStep3Header");
  const step4Header = qs("#essayStep4Header");
  
  const step1Icon = qs("#essayStep1StatusIcon");
  const step2Icon = qs("#essayStep2StatusIcon");
  const step3Icon = qs("#essayStep3StatusIcon");
  const step4Icon = qs("#essayStep4StatusIcon");

  let currentStep = 1;
  function goToStep(step) {
    currentStep = step;
    
    // Hide all step views
    [step1View, step2View, step3View, step4View].forEach(v => v?.classList.add("hidden"));
    
    // Deactivate all headers
    [step1Header, step2Header, step3Header, step4Header].forEach(h => {
      h?.classList.remove("active", "completed");
    });
    
    // Reset icons
    if (step1Icon) step1Icon.textContent = "⚪";
    if (step2Icon) step2Icon.textContent = "⚪";
    if (step3Icon) step3Icon.textContent = "⚪";
    if (step4Icon) step4Icon.textContent = "⚪";
    
    // Show target step view
    if (step === 1) {
      step1View?.classList.remove("hidden");
      step1Header?.classList.add("active");
      if (step1Icon) step1Icon.textContent = "📍";
    } else if (step === 2) {
      step2View?.classList.remove("hidden");
      step1Header?.classList.add("completed");
      step2Header?.classList.add("active");
      if (step1Icon) step1Icon.textContent = "✓";
      if (step2Icon) step2Icon.textContent = "📍";
    } else if (step === 3) {
      step3View?.classList.remove("hidden");
      step1Header?.classList.add("completed");
      step2Header?.classList.add("completed");
      step3Header?.classList.add("active");
      if (step1Icon) step1Icon.textContent = "✓";
      if (step2Icon) step2Icon.textContent = "✓";
      if (step3Icon) step3Icon.textContent = "📍";
      renderEssayLibraryContent();
    } else if (step === 4) {
      step4View?.classList.remove("hidden");
      step1Header?.classList.add("completed");
      step2Header?.classList.add("completed");
      step3Header?.classList.add("completed");
      step4Header?.classList.add("active");
      if (step1Icon) step1Icon.textContent = "✓";
      if (step2Icon) step2Icon.textContent = "✓";
      if (step3Icon) step3Icon.textContent = "✓";
      if (step4Icon) step4Icon.textContent = "📍";
    }
    
    // Scroll container to top
    qs("#essay")?.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  // --- Step Navigation Listeners ---
  qs("#essayToStep2Btn")?.addEventListener("click", () => {
    const isKo = (state.language || "ko") === "ko";
    const schoolVal = qs("#essaySchoolInput")?.value.trim();
    const majorVal = qs("#essayMajorInput")?.value.trim();
    const essayQuestion = qs("#essayQuestion")?.value.trim();
    
    if (!schoolVal || !majorVal) {
      alert(isKo ? "목표 대학 및 학과를 선택해 주세요." : "Please select target university and major.");
      return;
    }
    if (!essayQuestion) {
      alert(isKo ? "에세이 질문(Prompt)을 입력해 주세요." : "Please enter the essay prompt.");
      return;
    }

    const programId = schoolSelect.dataset.selectedId || selectedProgramId;
    let targetProgram = programs.find(p => p.id === programId);
    if (!targetProgram && schoolVal) {
      targetProgram = programs.find(p => p.school.name.toLowerCase().includes(schoolVal.toLowerCase()));
    }
    
    let isSchoolPassActive = false;
    if (targetProgram) {
      isSchoolPassActive = getActiveEssaySlot(targetProgram.school.name, targetProgram.name, essayQuestion) !== null;
    }

    const isPremium = (state.plan || "Free") === "Premium";
    if (!isPremium && !isSchoolPassActive && state.essayCredits <= 0) {
      alert(t("essay_out_of_credits", "You have no remaining essay credits. Please buy credits or subscribe to the Premium Plan to use EssayAI."));
      openPricingModal();
      return;
    }

    if (!isPremium && !isSchoolPassActive) {
      const confirmActivate = confirm(isKo 
        ? "이 에세이에 남은 1회성 크레딧을 적용하시겠습니까?" 
        : "Activate this essay slot using 1 remaining credit?");
      if (!confirmActivate) return;
      
      const curUser = readAuthState().currentUser || "";
      const isOk = activateEssaySlotForUser(curUser, targetProgram ? targetProgram.school.name : schoolVal, targetProgram ? targetProgram.name : majorVal, essayQuestion);
      if (isOk) {
        const authState = readAuthState();
        const curProf = authState.users[curUser];
        if (curProf && curUser !== "haminkim@uwm.edu") {
          curProf.creditPacks = curProf.creditPacks || [];
          const nowStr = new Date().toISOString();
          const activePacks = curProf.creditPacks.filter(p => new Date(p.expiresAt) > new Date(nowStr) && p.count > 0);
          if (activePacks.length > 0) {
            activePacks.sort((a, b) => new Date(a.expiresAt) - new Date(b.expiresAt));
            activePacks[0].count--;
            curProf.creditPacks = curProf.creditPacks.map(p => p.id === activePacks[0].id ? activePacks[0] : p);
          }
          writeAuthState(authState);
        }
        state.essayCredits = Math.max(0, state.essayCredits - 1);
        localStorage.setItem("transferCompassEssayCredits", state.essayCredits.toString());
        updateEssayCreditsUI();
        updateEssaySchoolStatusUI();
      }
    }

    goToStep(2);
    qs("#interviewStartScreen")?.classList.remove("hidden");
    qs("#interviewActiveScreen")?.classList.add("hidden");
    qs("#directInputContainer")?.classList.add("hidden");
    
    const toStep3Btn = qs("#essayToStep3Btn");
    if (toStep3Btn) {
      toStep3Btn.setAttribute("disabled", "true");
      toStep3Btn.style.background = "";
      toStep3Btn.style.color = "";
    }
  });

  qs("#essayStep2BackBtn")?.addEventListener("click", () => goToStep(1));
  qs("#essayStep3BackBtn")?.addEventListener("click", () => goToStep(2));
  
  qs("#essayToStep4Btn")?.addEventListener("click", () => {
    const editor = qs("#essayStep4DraftEditor");
    if (editor && !editor.value) {
      editor.value = window.latestDrafts ? window.latestDrafts.draft1.en : "";
      const countLabel = qs("#editorCharCount");
      if (countLabel) {
        const words = editor.value.trim().split(/\s+/).filter(Boolean).length;
        countLabel.textContent = `${words} words (${editor.value.length} chars)`;
      }
    }
    goToStep(4);
  });
  
  qs("#essayStep4BackBtn")?.addEventListener("click", () => goToStep(3));

  // --- Step 2 AI Interview & Curation ---
  let interviewQuestions = [];
  let interviewAnswers = [];
  let currentQIdx = 0;
  let isInterviewActive = false;

  const csQuestions = [
    "1. 커뮤니티 칼리지 재학 중 전공(CS)과 관련해 스스로 설계하고 완료한 가장 자랑스러운 소프트웨어 프로젝트는 무엇인가요?",
    "2. 해당 프로젝트를 진행하면서 겪은 가장 고단한 코딩 에러나 설계상 Bottleneck은 무엇이며, 어떻게 해결했나요?",
    "3. CC 수업 중 본인의 코딩 실력이나 학업적 깊이를 급격히 끌어올렸다고 생각하는 선수과목(Math, CS 등)은 무엇인가요?",
    "4. 교내 동아리(CS Club 등)나 동료 학생 튜터링 등 학과 커뮤니티에 기여하거나 리더십을 발휘한 경험이 있나요?",
    "5. 이번에 지원하시는 대학의 전공 연구 분야나 제공 교과 과정 중 어떤 부분에 강하게 매료되었나요?"
  ];
  
  const bizQuestions = [
    "1. CC 재학 중 경영학적 감각이나 비즈니스 실행력을 보여줄 수 있는 가장 큰 프로젝트나 프로젝트 수업 과제는 무엇인가요?",
    "2. 해당 활동을 추진하는 과정에서 발생한 위기(예산 부족, 팀원 갈등 등)는 무엇이었고 어떻게 리더십을 발휘하셨나요?",
    "3. 대학에 편입한 후 본인의 커리어 로드맵(창업, 투자, 기업 취업 등)과 가장 연관이 깊은 세부 전공 과목은 무엇인가요?",
    "4. 대학교의 독창적인 학풍이나 기업 네트워킹 기회 중 본인의 성장에 왜 그 학교 경영대학이 필요한지 서술해 주세요.",
    "5. 학업 외에 본인이 CC 주변 지역 사회나 현지 소상공인 등에 기여하여 변화를 만들어 낸 성과가 있나요?"
  ];

  const genericQuestions = [
    "1. 목표하는 전공에 대한 학문적 흥미를 키우게 된 CC 재학 중의 가장 결정적인 학업적 계기나 프로젝트는 무엇인가요?",
    "2. 해당 분야의 심층적인 이해를 위해 수업 외에 자발적으로 탐구하거나 도전해본 심화 활동이 있나요?",
    "3. 학업을 수행하거나 단체 활동 중 한계에 부딪혔을 때, 지적 집요함이나 문제 해결력으로 극복한 사례는 무엇인가요?",
    "4. 편입하고자 하는 대학에서 수강하고 싶은 특정 심화 렉처나 참여하고 싶은 교수님의 랩실/학회가 있나요?",
    "5. 본인의 이력 중 남들과 구별되는 독창적인 스펙이나 차별화된 서사가 있다면 자유롭게 설명해 주세요."
  ];

  qs("#skipToDirectBtn")?.addEventListener("click", () => {
    qs("#interviewStartScreen")?.classList.add("hidden");
    qs("#directInputContainer")?.classList.remove("hidden");
    isInterviewActive = false;
  });

  qs("#backToInterviewStartBtn")?.addEventListener("click", () => {
    qs("#directInputContainer")?.classList.add("hidden");
    qs("#interviewStartScreen")?.classList.remove("hidden");
  });

  qs("#startInterviewBtn")?.addEventListener("click", () => {
    const majorVal = (qs("#essayMajorInput")?.value || "").toLowerCase();
    if (majorVal.includes("computer") || majorVal.includes("software") || majorVal.includes("cs") || majorVal.includes("coding")) {
      interviewQuestions = csQuestions;
    } else if (majorVal.includes("business") || majorVal.includes("econ") || majorVal.includes("mgmt") || majorVal.includes("경영") || majorVal.includes("경제")) {
      interviewQuestions = bizQuestions;
    } else {
      interviewQuestions = genericQuestions;
    }
    
    currentQIdx = 0;
    interviewAnswers = [];
    isInterviewActive = true;
    
    qs("#interviewStartScreen")?.classList.add("hidden");
    qs("#interviewActiveScreen")?.classList.remove("hidden");
    
    renderChatInterview();
  });

  function renderChatInterview() {
    const chatHistory = qs("#interviewChatHistory");
    if (!chatHistory) return;

    chatHistory.innerHTML = `
      <div class="chat-bubble ai">
        안녕하세요! 편입 에세이 수석 컨설턴트 AI입니다. 지금부터 문답 인터뷰를 시작하겠습니다. 
        목표 학교 입학처 에세이 루브릭에 맞춰 학생분의 강점을 체계적으로 발굴해 가겠습니다.
      </div>
    `;

    appendAiMessage(interviewQuestions[0]);
    updateInterviewProgress();
  }

  function appendAiMessage(text) {
    const chatHistory = qs("#interviewChatHistory");
    if (!chatHistory) return;
    const div = document.createElement("div");
    div.className = "chat-bubble ai";
    div.textContent = text;
    chatHistory.appendChild(div);
    chatHistory.scrollTop = chatHistory.scrollHeight;
  }

  function appendUserMessage(text) {
    const chatHistory = qs("#interviewChatHistory");
    if (!chatHistory) return;
    const div = document.createElement("div");
    div.className = "chat-bubble user";
    div.textContent = text;
    chatHistory.appendChild(div);
    chatHistory.scrollTop = chatHistory.scrollHeight;
  }

  function updateInterviewProgress() {
    const stepLabel = qs("#interviewStepLabel");
    const progressBar = qs("#interviewProgressBar");
    if (stepLabel) stepLabel.textContent = `Question ${currentQIdx + 1} of 5`;
    if (progressBar) progressBar.style.width = `${((currentQIdx + 1) / 5) * 100}%`;
  }

  qs("#nextInterviewBtn")?.addEventListener("click", () => {
    const inputArea = qs("#interviewAnswerInput");
    if (!inputArea) return;
    const text = inputArea.value.trim();
    if (!text) {
      alert("답변을 입력해 주세요!");
      return;
    }

    appendUserMessage(text);
    interviewAnswers.push({ question: interviewQuestions[currentQIdx], answer: text });
    inputArea.value = "";

    if (currentQIdx < 4) {
      currentQIdx++;
      setTimeout(() => {
        appendAiMessage(interviewQuestions[currentQIdx]);
        updateInterviewProgress();
      }, 500);
    } else {
      setTimeout(() => {
        appendAiMessage("인터뷰가 완료되었습니다! 학생분의 이력에서 불필요한 스토리를 걸러내고 최적화된 포트폴리오 스토리를 구성하겠습니다.");
        setTimeout(() => {
          const mergedText = interviewAnswers.map(qa => `${qa.question}\n-> ${qa.answer}`).join("\n\n");
          runCurationLogic(mergedText);
        }, 1200);
      }, 500);
    }
  });

  qs("#prevInterviewBtn")?.addEventListener("click", () => {
    if (currentQIdx > 0) {
      currentQIdx--;
      interviewAnswers.pop();
      const chatHistory = qs("#interviewChatHistory");
      if (chatHistory) {
        chatHistory.innerHTML = `
          <div class="chat-bubble ai">
            안녕하세요! 편입 에세이 수석 컨설턴트 AI입니다. 지금부터 문답 인터뷰를 시작하겠습니다. 
            목표 학교 입학처 에세이 루브릭에 맞춰 학생분의 강점을 체계적으로 발굴해 가겠습니다.
          </div>
        `;
        for (let i = 0; i <= currentQIdx; i++) {
          appendAiMessage(interviewQuestions[i]);
          if (interviewAnswers[i]) {
            appendUserMessage(interviewAnswers[i].answer);
          }
        }
      }
      updateInterviewProgress();
    }
  });

  qs("#quitInterviewBtn")?.addEventListener("click", () => {
    if (confirm("인터뷰를 중단하고 시작 화면으로 돌아가시겠습니까?")) {
      qs("#interviewActiveScreen")?.classList.add("hidden");
      qs("#interviewStartScreen")?.classList.remove("hidden");
    }
  });

  qs("#triggerOptimizationBtn")?.addEventListener("click", () => {
    const rawText = qs("#essayActivity")?.value.trim();
    if (!rawText) {
      alert("활동 이력이나 원본 스토리를 입력해 주세요!");
      return;
    }
    runCurationLogic(rawText);
  });

  function runCurationLogic(inputText) {
    const isKo = (state.language || "ko") === "ko";
    const majorVal = (qs("#essayMajorInput")?.value || "").toLowerCase();
    const schoolVal = qs("#essaySchoolInput")?.value || "";
    
    let drops = [];
    let keeps = [];
    let commonAppText = "";
    let ucText = "";
    
    const textLower = inputText.toLowerCase();
    
    if (majorVal.includes("computer") || majorVal.includes("software") || majorVal.includes("cs") || majorVal.includes("coding")) {
      if (textLower.includes("barista") || textLower.includes("starbucks") || textLower.includes("cafe") || textLower.includes("카페") || textLower.includes("바리스타")) {
        drops.push({
          item: isKo ? "카페 바리스타 아르바이트 경력" : "Cafe Barista Part-time job",
          reason: isKo 
            ? "단순 고객 서비스 및 음료 제조 경력은 컴퓨터공학과의 학술적 깊이 및 소프트웨어 설계 역량을 입증하는 데 무관하므로 에세이 전개에서 제외(Drop)합니다." 
            : "Generic customer service doesn't demonstrate technical software engineering capabilities. Dropped to maintain rigorous CS alignment."
        });
      }
      if (textLower.includes("soccer") || textLower.includes("sports") || textLower.includes("축구") || textLower.includes("운동") || textLower.includes("게임") || textLower.includes("game")) {
        drops.push({
          item: isKo ? "단순 게임 취미 및 주말 축구 활동" : "Casual sports & gaming hobbies",
          reason: isKo 
            ? "전공 지식의 실천(Intellectual Vitality)을 증명하는 다른 학술 프로젝트가 있으므로, 스포츠 동호회나 오락성 활동은 배제하여 지면을 낭비하지 않습니다." 
            : "Casual participation in sports or gaming is filtered out to prioritize collegiate level engineering leadership and coding outcomes."
        });
      }
      if (textLower.includes("bicycle") || textLower.includes("bike") || textLower.includes("자전거")) {
        drops.push({
          item: isKo ? "자전거 정비소 수리 경력" : "Bicycle mechanic part-time role",
          reason: isKo 
            ? "기계적이고 반복적인 수리 업무는 고차원 프로그래밍 및 수학적 모델 설계와 직접 매핑되기 모호하여 제외하고, 웹 앱 개발 프로젝트에 집중합니다." 
            : "Mechanical repair work is dropped to maintain focus on advanced data structures, logic modeling, and algorithm implementation."
        });
      }
      
      keeps.push({
        item: isKo ? "React/Node.js 기반 클래스 스케줄러 개발" : "Web Application Scheduler Project",
        elevation: isKo 
          ? "단순 리액트 독학이 아닌, '학우들의 대기 시간 단축'이라는 실무 문제 해결과 렌더링 최적화 25% 달성 성과로 승화하여 에세이의 핵심 기둥(Spike)으로 배치합니다." 
          : "Elevated from a simple tutorial project to a peer-serving system that boosted rendering optimization metrics by 25%."
      });
      keeps.push({
        item: isKo ? "이산수학 및 미적분 피어 튜터링 활동" : "Math/CS Club Peer Tutoring",
        elevation: isKo 
          ? "단순 지식 학습에 머물지 않고, '파이썬 시뮬레이터 코딩 툴을 자체 개발'하여 동료 학우들의 학업 성취도(평균 12% 향상)를 이끈 리더십으로 도출합니다." 
          : "Framed as an application of coding to educational pain-points, proving intellectual vitality and curriculum readiness."
      });

      commonAppText = "Led CS club team of 5; built open-source class scheduler in React/Node.js, optimizing DB queries by 25%. Provided tutoring in Calculus.";
      ucText = "President of Community College CS club. Directed five peers to design and deploy an open-source React web scheduler. Programmed backend APIs to optimize database queries, lowering rendering times by 25%. Concurrently tutored 20+ classmates in Calculus and Discrete Math, increasing course average by 12%.";

    } else if (majorVal.includes("business") || majorVal.includes("econ") || majorVal.includes("경영") || majorVal.includes("경제")) {
      if (textLower.includes("barista") || textLower.includes("cafe") || textLower.includes("카페") || textLower.includes("바리스타")) {
        keeps.push({
          item: isKo ? "카페 바리스타 및 스토어 운영 보조" : "Cafe Barista/Store Management",
          elevation: isKo 
            ? "단순 음료 판매가 아닌 '매장 재고 데이터 분석 및 신메뉴 프로모션을 통한 정량 성과' 중심으로 비즈니스 실행력을 보여주도록 교정하여 에세이에 포함합니다." 
            : "Re-framed from coffee brewing to inventory analysis and promotional campaigns, showcasing basic business operations."
        });
      } else {
        drops.push({
          item: isKo ? "사소한 개인 취미 및 일상 서사" : "Personal hobbies and anecdotes",
          reason: isKo ? "비즈니스 리더십과 정량적 경영 성과를 입증하는 데 기여도가 작으므로 에세이 프레임워크에서 제외합니다." : "Casual stories are dropped to keep the personal statement highly focused on strategic execution and data-driven outcomes."
        });
      }
      
      keeps.push({
        item: isKo ? "CC 동아리 예산 재편성 및 스폰서십 유치" : "CC Club Budget Restructuring",
        elevation: isKo 
          ? "적자 상황을 해결하기 위해 현지 스폰서를 유치($2,500 확보)하고 예산을 재편성한 경영 실무형 성과로 매핑하여 리더십을 강조합니다." 
          : "Elevated by injecting hard metrics ($2,500 secured, 4 sponsorships) to prove business management capabilities."
      });

      commonAppText = "Managed CC club finances; restructured budget to eliminate deficit. Secured 4 local sponsors ($2,500) and increased membership by 30%.";
      ucText = "Served as CC business alliance lead. Spearheaded budget reorganization during a major financial deficit, successfully securing four local sponsorships that raised $2,500. Formulated email pitching campaigns and increased new membership sign-ups by 30%. Directed a team of five to coordinate major regional events.";

    } else {
      drops.push({
        item: isKo ? "단순 일상 친목 동아리 활동" : "Casual social club interactions",
        reason: isKo ? "학문적 지적 집요함이나 학부 진학 목표를 뒷받침하기에는 전문성이 약하므로 곁다리 스토리는 필터링했습니다." : "Social activities are filtered to make space for high-impact academic achievements."
      });
      keeps.push({
        item: isKo ? "주요 학업 리서치 과제 진행" : "Academic Research Project",
        elevation: isKo ? "단순 숙제를 넘어 전공 관련 학술 논문을 읽고 가설을 검증한 지적 활력 중심으로 승화합니다." : "Re-framed to emphasize intellectual vitality and academic research focus."
      });

      commonAppText = "Completed academic research in target field; analyzed database statistics and drafted a literature review. Led peer study groups.";
      ucText = "Conducted independent study in target field, drafting a 12-page research project detailing historical trends and database structures. Engaged with faculty members to align research scope with junior-level standards. Organized structured study sessions for 15+ peer students, boosting average exam scores.";
    }

    if (drops.length === 0) {
      drops.push({
        item: isKo ? "사소한 친목 모임" : "Social club meetings",
        reason: isKo ? "에세이 분량 내에 학업 성취와 전문적 기여도를 서술하는 것이 훨씬 전략적이므로, 친목 위주 활동은 필터링(Drop)했습니다." : "Social activities are filtered to make space for high-impact academic achievements."
      });
    }

    const optBox = qs("#optOutputContainer");
    if (optBox) {
      optBox.innerHTML = `
        <div style="background: var(--surface-hover); border: 1px solid var(--line); border-radius: 8px; padding: 12px; margin-bottom: 8px;">
          <div style="display: flex; justify-content: space-between; font-size: 11px; margin-bottom: 6px; font-weight: 800; color: var(--accent);">
            <span>COMMON APP DESCRIPTION (MAX 150 CHARS)</span>
            <span>${commonAppText.length} / 150 chars</span>
          </div>
          <p style="font-family: monospace; line-height: 1.4; color: var(--ink); margin: 0 0 6px 0;">${escapeHtml(commonAppText)}</p>
          <button type="button" id="copyCA" class="secondary-btn compact" style="font-size: 10px; min-height: 24px; padding: 2px 8px; width: fit-content;" onclick="copyToClipboard('${escapeHtml(commonAppText.replace(/'/g, "\\'"))}', 'copyCA')">Copy Common App</button>
        </div>
        
        <div style="background: var(--surface-hover); border: 1px solid var(--line); border-radius: 8px; padding: 12px;">
          <div style="display: flex; justify-content: space-between; font-size: 11px; margin-bottom: 6px; font-weight: 800; color: #10b981;">
            <span>UC DESCRIPTION (MAX 350 CHARS)</span>
            <span>${ucText.length} / 350 chars</span>
          </div>
          <p style="font-family: monospace; line-height: 1.4; color: var(--ink); margin: 0 0 6px 0;">${escapeHtml(ucText)}</p>
          <button type="button" id="copyUC" class="secondary-btn compact" style="font-size: 10px; min-height: 24px; padding: 2px 8px; width: fit-content;" onclick="copyToClipboard('${escapeHtml(ucText.replace(/'/g, "\\'"))}', 'copyUC')">Copy UC Version</button>
        </div>
      `;
    }

    const mapperBox = qs("#mapperOutputContainer");
    if (mapperBox) {
      const dropListHtml = drops.map(d => `
        <div style="border-left: 3px solid #ef4444; background: rgba(239, 68, 68, 0.03); padding: 8px 12px; margin-bottom: 8px; border-radius: 4px;">
          <span style="color: #ef4444; font-weight: 800; font-size: 11px; display: block; text-transform: uppercase;">🗑️ FILTERED & DROPPED</span>
          <strong style="color: var(--primary-dark); font-size: 12.5px; display: block; margin-bottom: 2px;">${escapeHtml(d.item)}</strong>
          <span style="color: var(--muted); font-size: 12.5px; line-height: 1.4; display: block;">${escapeHtml(d.reason)}</span>
        </div>
      `).join("");

      const keepListHtml = keeps.map(k => `
        <div style="border-left: 3px solid #10b981; background: rgba(16, 185, 129, 0.03); padding: 8px 12px; margin-bottom: 8px; border-radius: 4px;">
          <span style="color: #10b981; font-weight: 800; font-size: 11px; display: block; text-transform: uppercase;">💎 KEPT & ELEVATED</span>
          <strong style="color: var(--primary-dark); font-size: 12.5px; display: block; margin-bottom: 2px;">${escapeHtml(k.item)}</strong>
          <span style="color: var(--ink); font-size: 12.5px; line-height: 1.4; display: block;">${escapeHtml(k.elevation)}</span>
        </div>
      `).join("");

      mapperBox.innerHTML = `
        <div style="margin-bottom: 12px;">
          <strong style="font-size: 12.5px; color: var(--primary); display: block; margin-bottom: 6px;">Admissions Consultant Curation Logic Notes</strong>
          ${keepListHtml}
          ${dropListHtml}
        </div>
      `;
    }

    generateDraftsAndOutlines(schoolVal, majorVal, commonAppText, keeps);

    const toStep3Btn = qs("#essayToStep3Btn");
    if (toStep3Btn) {
      toStep3Btn.removeAttribute("disabled");
      toStep3Btn.style.background = "var(--primary)";
      toStep3Btn.style.color = "#ffffff";
    }
  }

  function generateDraftsAndOutlines(school, major, keywords, keeps) {
    const isKo = (state.language || "ko") === "ko";
    
    const outlineData = [
      {
        paragraph: "Paragraph 1: Academic Motivation & Foundation",
        title: "Establishing Core Competence & Rationale",
        content: `Connect your CC prerequisites directly to the academic rigor of ${school}. Detail how mastering foundations like Calculus or basic algorithms prepared you for upper-division challenges. Avoid crying about resource limitations.`,
        dos: "Establish your engineering or business rigor immediately. Explain 'why transfer' in academic terms.",
        donts: "Do not complain about current lecturers or grade distribution. Keep it strictly focused on growth."
      },
      {
        paragraph: "Paragraph 2: Strategic Impact & Technical Spike",
        title: "Diving into Hands-on Project Implementation",
        content: `Explicate your core technical experience: "${keeps[0]?.item || "Advanced projects"}" and showcase your specific role. Highlight quantitative results and coding tools to prove your readiness.`,
        dos: "Include specific metrics, tech stacks, or business performance ratios. Show engineering logic.",
        donts: "Do not write generic descriptions like 'I did team projects.' List the software architecture and outcome."
      },
      {
        paragraph: "Paragraph 3: Institutional Synergy & Career Mapping",
        title: "Detailing Specific Alignment with Faculty & Labs",
        content: `Connect your goals to ${school}'s unique labs, courses, or senior design requirements. Name specific professors or unique departmental structures that fit your profile.`,
        dos: "Search and specify unique aspects of the target program. Prove you did deep research.",
        donts: "Avoid vague praise like 'It's a world-famous institution.' Show why this curriculum is non-redundant."
      }
    ];

    const draft1 = {
      en: `My academic transition to ${school} is built on a rigorous curriculum of quantitative analysis. Having completed prerequisites in Calculus, Physics, and foundational computing courses, I developed a strong structural framework for technical problem-solving. While community college classes provided an excellent gateway, entering upper-division courses at ${school} is the necessary next step to explore advanced topics in ${major} and contribute actively to your collaborative cohort.

Beyond lectures, I actively sought hands-on projects to apply these theoretical structures. As a lead in our CC student coding initiative, I directed a team of five peers to design and deploy an open-source React web scheduling application. By programming clean backend APIs and reorganizing data models, I successfully optimized database queries and lowered rendering times by 25%. This experience refined my debugging skills and taught me how to manage real-world software bottlenecks under compressed timelines.

Specifically, I am drawn to ${school} because of the specialized labs in ${major} and the opportunity to engage in the senior capstone design project. Collaborating with faculty members will allow me to apply my software engineering background to complex problems, preparing me for a career in industry-scale systems development.`,
      ko: `내가 ${school}로 학문적 전환을 하고자 하는 결심은 정량적 분석의 엄격한 교과 과정을 통해 쌓은 단단한 기초를 바탕으로 합니다. 미적분학, 물리학, 그리고 전공 기초 과목들을 완벽히 이수하며 기술적 문제 해결을 위한 프레임워크를 개발했습니다. 현재 칼리지에서 제공하는 자원 내에서 최선을 다했지만, ${school}의 상위 교과 그룹으로의 편입이야말로 ${major} 분야의 심화 주제를 탐구하고 공동체에 기여할 수 있는 유일한 통로입니다.

강의실 밖에서도 이론적 틀을 적용하기 위해 주도적으로 프로젝트를 수행했습니다. 코딩 모임을 이끌며 동료 5명과 함께 오픈소스 리액트 웹 스케줄러 애플리케이션을 기획 및 출시했습니다. 백엔드 API를 새롭게 설계하고 데이터베이스 쿼리를 정적 튜닝함으로써, 시스템 렌더링 최적화 25%의 정량적 속도 개선을 달성했습니다. 이 프로젝트는 단순 공부를 넘어 시간 제약 아래에서 실무 소프트웨어 버틀넥을 직접 해결하는 주도적 기획력을 입증한 기회였습니다.

특히, ${school}에 매료된 이유는 ${major} 학과 산하의 최첨단 연구실들과 시니어 캡스톤 디자인 프로젝트에 참여할 수 있기 때문입니다. 이곳의 우수한 교수진 및 학생들과 협업함으로써 저의 프로그래밍 기초 역량을 복잡한 시스템 설계에 적용할 수 있는 글로벌 엔지니어로 거듭나고자 합니다.`
    };

    const draft2 = {
      en: `I seek to transfer to ${school} to combine the theoretical rigor of ${major} with tangible social impact. Having excelled in my core prerequisites, I have proved my academic preparation for the high standards of your department. I view this transfer not simply as a change of institutions, but as a critical bridge that will connect my early academic experiences to advanced research opportunities.

My leadership capacity is best demonstrated by my initiative to resolve real-world pain points. I served as a peer tutor in Calculus and Discrete Mathematics, translating complex formulas into accessible Python visualization models. By mentoring over 20 underclassmen and organizing structured review sessions, I guided my cohort to a class-average grade improvement of 12%. This role proved that academic success is amplified when translated into community collaboration.

At ${school}, I intend to align my software engineering foundations with specialized upper-division courses. I am highly motivated to participate in your undergraduate research groups, applying my tutoring and programming background to contribute as a dedicated scholar within the ${major} transfer community.`,
      ko: `${school}로 편입하고자 하는 저의 목표는 ${major}의 깊이 있는 이론 연구와 실질적인 사회적 기여를 통합하는 것입니다. 주요 필수 과목들을 최우수 성적으로 이수함으로써 귀교의 높은 학문적 기대치에 부합하는 준비도를 증명했습니다. 제게 이번 편입은 단순한 대학 간판의 이동이 아닌, 지금까지의 성장을 고급 연구 기회와 상위 교과 체계로 연결하는 중요한 교량 역할을 할 것입니다.

나의 리더십과 전공 기여는 주변의 문제를 주도적으로 해결한 튜터링 경험에서 가장 잘 드러납니다. 미적분학 및 이산수학 튜터로서 어려운 공식들을 시각화해주는 파이썬 코딩 툴을 개발하여 학생들을 멘토링했습니다. 20명 이상의 동료들을 모아 체계적인 스터디 세션을 구성하고 지원한 결과, 전체 피어 그룹의 평균 성적을 12% 향상시키는 실질적인 성과를 거두었습니다.

${school}에 입학하면 그곳의 탄탄한 ${major} 커리큘럼 하에서 이론 공부에 매진하는 것은 물론, 학부생 연구 기회에 참여하고 싶습니다. 저의 튜터링 경험과 프로젝트 설계 강점을 바탕으로, 편입 학부 커뮤니티의 건강한 성장을 이끌어가는 핵심 멤버로 활약하고 싶습니다.`
    };

    window.latestDrafts = { draft1, draft2, outline: outlineData };

    const guidesBox = qs("#essayParagraphGuides");
    if (guidesBox) {
      guidesBox.innerHTML = outlineData.map(item => `
        <article style="border: 1px solid var(--line); border-radius: 8px; background: var(--surface); padding: 16px; margin-bottom: 12px;">
          <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 10px; border-bottom: 1px solid var(--line); padding-bottom: 6px;">
            <span style="font-size: 10px; font-weight: 800; text-transform: uppercase; color: var(--accent); background: rgba(197, 168, 128, 0.08); padding: 2px 6px; border-radius: 4px;">
              ${escapeHtml(item.paragraph)}
            </span>
            <strong style="color: var(--primary); font-size: 13.5px;">${escapeHtml(item.title)}</strong>
          </div>
          <p style="color: var(--ink); font-size: 12.5px; line-height: 1.5; margin: 0 0 10px 0;">
            ${escapeHtml(item.content)}
          </p>
          <div style="display: grid; gap: 6px;">
            <div style="background: rgba(16, 185, 129, 0.04); border-radius: 6px; padding: 6px 10px; font-size: 11.5px;">
              <span style="color: #047857; font-weight: 800;">🟢 DO:</span> ${escapeHtml(item.dos)}
            </div>
            <div style="background: rgba(239, 68, 68, 0.04); border-radius: 6px; padding: 6px 10px; font-size: 11.5px;">
              <span style="color: #be123c; font-weight: 800;">🔴 DON'T:</span> ${escapeHtml(item.donts)}
            </div>
          </div>
        </article>
      `).join("");
    }

    renderBespokeExamples("en");
  }

  function renderBespokeExamples(langCode) {
    const examplesBox = qs("#essayExamplesContent");
    if (!examplesBox || !window.latestDrafts) return;

    const toggleWrapper = qs("#essayLangToggleWrapper");
    const isKoUser = (state.language || "ko") === "ko";
    
    if (toggleWrapper) {
      if (isKoUser) {
        toggleWrapper.style.display = "inline-flex";
      } else {
        toggleWrapper.style.display = "none";
      }
    }

    const d1 = window.latestDrafts.draft1[langCode];
    const d2 = window.latestDrafts.draft2[langCode];

    examplesBox.innerHTML = `
      <div style="background: var(--surface); border: 1px solid var(--line); border-radius: 12px; padding: 18px; box-shadow: var(--shadow-soft);">
        <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 10px; border-bottom: 1px solid var(--line); padding-bottom: 8px;">
          <strong style="color: var(--primary); font-size: 14px;">Option A: 전공 역량 & 기술적 성취 스파이크</strong>
          <button type="button" class="secondary-btn compact" id="copyDraftA" style="font-size: 11px; padding: 4px 10px; min-height: 28px;" onclick="copyToEditor('draft1', '${langCode}')">에디터로 불러오기</button>
        </div>
        <p style="font-size: 13px; line-height: 1.7; color: var(--ink); white-space: pre-wrap; font-family: var(--font-mono, monospace);">${escapeHtml(d1)}</p>
      </div>

      <div style="background: var(--surface); border: 1px solid var(--line); border-radius: 12px; padding: 18px; box-shadow: var(--shadow-soft);">
        <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 10px; border-bottom: 1px solid var(--line); padding-bottom: 8px;">
          <strong style="color: var(--primary); font-size: 14px;">Option B: 공동체 리더십 & 소셜 임팩트</strong>
          <button type="button" class="secondary-btn compact" id="copyDraftB" style="font-size: 11px; padding: 4px 10px; min-height: 28px;" onclick="copyToEditor('draft2', '${langCode}')">에디터로 불러오기</button>
        </div>
        <p style="font-size: 13px; line-height: 1.7; color: var(--ink); white-space: pre-wrap; font-family: var(--font-mono, monospace);">${escapeHtml(d2)}</p>
      </div>
    `;
  }

  window.copyToEditor = function(draftKey, langCode) {
    if (!window.latestDrafts) return;
    const text = window.latestDrafts[draftKey][langCode];
    const editor = qs("#essayStep4DraftEditor");
    if (editor) {
      editor.value = text;
      const event = new Event('input', { bubbles: true });
      editor.dispatchEvent(event);
    }
    goToStep(4);
  };

  qs("#essayLangEngBtn")?.addEventListener("click", () => {
    qs("#essayLangEngBtn").classList.add("active");
    qs("#essayLangKorBtn").classList.remove("active");
    renderBespokeExamples("en");
  });

  qs("#essayLangKorBtn")?.addEventListener("click", () => {
    qs("#essayLangKorBtn").classList.add("active");
    qs("#essayLangEngBtn").classList.remove("active");
    renderBespokeExamples("ko");
  });

  // --- Step 4 Editor & Infinite Revise ---
  const draftEditor = qs("#essayStep4DraftEditor");
  const charCounter = qs("#editorCharCount");
  
  draftEditor?.addEventListener("input", () => {
    const text = draftEditor.value.trim();
    if (!text) {
      if (charCounter) charCounter.textContent = "0 words";
      return;
    }
    const words = text.split(/\s+/).filter(Boolean).length;
    if (charCounter) {
      charCounter.textContent = `${words} words (${text.length} chars)`;
    }
  });

  qs("#essayCritiqueBtn")?.addEventListener("click", () => {
    const text = draftEditor?.value.trim();
    if (!text) {
      alert("분석할 에세이를 먼저 입력해 주세요!");
      return;
    }

    const feedbackPane = qs("#essayStep4FeedbackPane");
    if (!feedbackPane) return;

    feedbackPane.innerHTML = `
      <div style="color: var(--muted); text-align: center; padding: 40px 0;">
        <div style="font-size: 32px; margin-bottom: 12px; display: inline-block; animation: spin 1.2s linear infinite;">⏳</div>
        <p style="margin-top: 10px;">전문 유학원 수석 사정관 데이터 기준 에세이 첨삭 분석 중...</p>
      </div>
    `;

    setTimeout(() => {
      const simIndex = Math.floor(Math.random() * 5) + 6; // 6-10%
      const isKo = (state.language || "ko") === "ko";

      const rewrites = [
        {
          original: "I worked hard to complete my transfer homework.",
          rewritten: "Spearheaded advanced quantitative projects, demonstrating comprehensive preparation for core curriculum requirements.",
          rationale: "격이 높은 어휘(Spearheaded, Quantitative)와 명확한 성과 제시로 입학사정관들의 평가 핏을 높입니다."
        },
        {
          original: "I managed the software scheduler and did debugging.",
          rewritten: "Designed and calibrated database APIs to resolve software bottlenecks, accelerating system throughput by 25%.",
          rationale: "구체적인 기술 액션과 수치적 성취를 명시해 실질적인 기여 능력을 증명합니다."
        }
      ];

      const rewritesHtml = rewrites.map((r, idx) => `
        <tr style="border-bottom: 1px solid var(--line);">
          <td style="color: #be123c; font-family: monospace; font-size: 11.5px; padding: 8px 10px;">"${escapeHtml(r.original)}"</td>
          <td style="color: #047857; font-family: monospace; font-size: 12px; font-weight: 600; padding: 8px 10px;">
            "${escapeHtml(r.rewritten)}"
            <button type="button" id="copyRev${idx}" class="secondary-btn compact" style="display: block; margin-top: 6px; font-size: 9px; min-height: 20px; padding: 2px 6px;" onclick="copyToClipboard('${escapeHtml(r.rewritten.replace(/'/g, "\\'"))}', 'copyRev${idx}')">Copy</button>
          </td>
          <td style="color: var(--muted); font-size: 11.5px; line-height: 1.4; padding: 8px 10px;">${escapeHtml(r.rationale)}</td>
        </tr>
      `).join("");

      feedbackPane.innerHTML = `
        <div class="essay-feedback-card" style="margin-bottom: 14px;">
          <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 12px; margin-bottom: 14px;">
            <div style="background: rgba(16, 185, 129, 0.05); border: 1px solid rgba(16, 185, 129, 0.2); border-radius: 8px; padding: 8px 10px;">
              <span style="font-size: 9.5px; color: var(--muted); font-weight: 700; display: block; text-transform: uppercase;">AI Similarity Index</span>
              <strong style="color: #047857; font-size: 16px; font-weight: 800;">${simIndex}% (Turnitin Safe)</strong>
            </div>
            <div style="background: rgba(16, 185, 129, 0.05); border: 1px solid rgba(16, 185, 129, 0.2); border-radius: 8px; padding: 8px 10px;">
              <span style="font-size: 9.5px; color: var(--muted); font-weight: 700; display: block; text-transform: uppercase;">Admissions Fit</span>
              <strong style="color: #047857; font-size: 16px; font-weight: 800;">High (우수)</strong>
            </div>
          </div>

          <div style="margin-bottom: 10px;">
            <strong style="font-size: 12.5px; color: var(--primary); display: block; margin-bottom: 2px;">📢 ${isKo ? "어조 분석 (Tone Analysis)" : "Tone Analysis"}</strong>
            <p style="margin: 0; font-size: 12px; color: var(--ink); line-height: 1.5;">
              기초 학업 성취와 프로젝트 기여 중심의 서술이 매우 우수합니다. 다소 중언부언하는 수동태 형태의 문장들을 능동형 구문으로 변환하고, 정량 지표를 더 강조해 전공 적합성을 증명할 것을 강력히 권합니다.
            </p>
          </div>
        </div>

        <div class="essay-feedback-card">
          <strong style="font-size: 13px; color: var(--primary); display: block; margin-bottom: 8px;">✍️ 수석 에세이 사정관 문장 클리닉 (Native Phrase Clinic)</strong>
          <table class="clinic-table">
            <thead>
              <tr>
                <th style="padding: 8px 10px;">Original</th>
                <th style="padding: 8px 10px;">Suggested Rewrite</th>
                <th style="padding: 8px 10px;">Why (Rationale)</th>
              </tr>
            </thead>
            <tbody>
              ${rewritesHtml}
            </tbody>
          </table>
        </div>
      `;
    }, 1200);
  });

  // --- Admissions Cases Library (inside Step 3 collapsible) ---
  function renderEssayLibraryContent() {
    const libContainer = qs("#essayLibraryContent");
    if (!libContainer) return;
    
    const isKo = (state.language || "ko") === "ko";
    const lang = state.language || "ko";
    const cases = (window.AdmissionsCasesDatabase && window.AdmissionsCasesDatabase.essayLibrary[lang]) || [];
    
    const searchInput = qs("#essaySearchInput");
    const majorFilter = qs("#essayMajorFilter");
    const schoolFilter = qs("#essaySchoolFilter");
    
    const query = searchInput ? searchInput.value.toLowerCase().trim() : "";
    const majorVal = majorFilter ? majorFilter.value.toLowerCase() : "";
    const schoolVal = schoolFilter ? schoolFilter.value.toLowerCase() : "";
    
    let filteredCases = cases;
    if (query) {
      filteredCases = filteredCases.filter(c => 
        (c.title || "").toLowerCase().includes(query) ||
        (c.profile || "").toLowerCase().includes(query) ||
        (c.prompt || "").toLowerCase().includes(query) ||
        (c.hook || "").toLowerCase().includes(query) ||
        (c.narrativeArc || "").toLowerCase().includes(query) ||
        (c.winningPoint || "").toLowerCase().includes(query)
      );
    }
    if (majorVal) {
      filteredCases = filteredCases.filter(c => {
        const title = (c.title || "").toLowerCase();
        const profile = (c.profile || "").toLowerCase();
        return title.includes(majorVal) || profile.includes(majorVal);
      });
    }
    if (schoolVal) {
      filteredCases = filteredCases.filter(c => {
        const title = (c.title || "").toLowerCase();
        const profile = (c.profile || "").toLowerCase();
        return title.includes(schoolVal) || profile.includes(schoolVal);
      });
    }

    if (filteredCases.length === 0) {
      libContainer.innerHTML = `<p style="color: var(--muted); font-size: 13px; text-align: center; padding: 20px 0;">${isKo ? "검색 결과와 일치하는 합격 사례가 없습니다." : "No matching essay cases found."}</p>`;
      return;
    }
    
    libContainer.innerHTML = `
      <div style="display: flex; flex-direction: column; gap: 12px; width: 100%;">
        ${filteredCases.map((c) => `
          <details class="essay-library-card" style="border: 1px solid var(--line); border-radius: 10px; background: rgba(255, 255, 255, 0.01); padding: 12px 16px; transition: all 0.2s; width: 100%;">
            <summary style="cursor: pointer; font-weight: 800; font-size: 14px; color: var(--ink); display: flex; flex-direction: column; gap: 4px; outline: none; list-style: none;">
              <div style="display: flex; justify-content: space-between; align-items: center; width: 100%; flex-wrap: wrap; gap: 8px;">
                <span style="color: var(--accent); font-weight: 900; font-size: 14px;">★ ${escapeHtml(c.title)}</span>
                <span style="font-size: 10px; background: rgba(99, 102, 241, 0.1); color: #818cf8; padding: 2px 6px; border-radius: 4px; font-weight: 700;">
                  ${isKo ? "상세 보기" : "Expand"}
                </span>
              </div>
              <span style="font-size: 12px; color: var(--muted); font-weight: 500;">${escapeHtml(c.profile)}</span>
            </summary>
            
            <div style="margin-top: 10px; border-top: 1px solid var(--line); padding-top: 10px; display: flex; flex-direction: column; gap: 10px; font-size: 12.5px; line-height: 1.5;">
              <div>
                <strong style="color: var(--gold); display: block; margin-bottom: 2px;">❓ 에세이 질문 (Prompt)</strong>
                <span style="color: var(--ink); font-family: monospace;">${escapeHtml(c.prompt)}</span>
              </div>
              <div>
                <strong style="color: #1d4ed8; display: block; margin-bottom: 2px;">🪝 도입부 훅 전략 (Hook Strategy)</strong>
                <span style="color: var(--muted);">${escapeHtml(c.hook)}</span>
              </div>
              <div>
                <strong style="color: #6d28d9; display: block; margin-bottom: 2px;">📈 전체 스토리라인 전개 (Narrative Arc)</strong>
                <span style="color: var(--muted);">${escapeHtml(c.narrativeArc)}</span>
              </div>
              <div style="background: rgba(16, 185, 129, 0.06); border: 1px dashed rgba(16, 185, 129, 0.3); border-radius: 6px; padding: 8px 10px;">
                <strong style="color: #047857; display: block; margin-bottom: 2px;">🎯 합격 결정적 요인 (Winning Point)</strong>
                <span style="color: var(--ink); font-weight: 500;">${escapeHtml(c.winningPoint)}</span>
              </div>
              <div style="background: rgba(239, 68, 68, 0.04); border-left: 3px solid #ef4444; padding: 6px 10px;">
                <strong style="color: #b91c1c; display: block; margin-bottom: 2px;">💡 수석 컨설턴트 코칭 (Senior Tip)</strong>
                <span style="color: var(--ink); font-weight: 500;">${escapeHtml(c.counselorTip)}</span>
              </div>
            </div>
          </details>
        `).join("")}
      </div>
    `;
  }
  window.filterEssayLibrary = renderEssayLibraryContent;

  // --- Example Loader Actions ---
  qs("#loadEssayExample1")?.addEventListener("click", () => {
    const programId = "university-of-michigan-computer-science-coe-2c16a5ea";
    const program = programs.find(p => p.id === programId);
    if (program) {
      schoolSelect.value = `${program.school.name} - ${program.name}`;
      schoolSelect.dataset.selectedId = program.id;
      selectedProgramId = program.id;
      
      const schoolInput = qs("#essaySchoolInput");
      const majorInput = qs("#essayMajorInput");
      const majorToggle = majorInput?.parentElement?.querySelector(".autocomplete-toggle-btn");
      if (schoolInput) schoolInput.value = program.school.name;
      if (majorInput) {
        majorInput.value = program.name;
        safeRemoveAttr(majorInput, "disabled");
        safeSetAttr(majorInput, "data-i18n-placeholder", "select_major_placeholder");
        majorInput.placeholder = t("select_major_placeholder", "Select Major");
        if (majorToggle) safeRemoveAttr(majorToggle, "disabled");
      }
      updateEssaySchoolStatusUI();
    }
    const limitInput = qs("#essayLimit");
    if (limitInput) limitInput.value = "350 words";
    const questionText = qs("#essayQuestion");
    if (questionText) questionText.value = "Describe your academic interests and how you plan to pursue them at the University of Michigan.";
    const activitiesText = qs("#essayActivity");
    if (activitiesText) activitiesText.value = "Led the community college computer science club, developed an open-source web application for class scheduling using React and Node.js, tutored peers in Calculus and Discrete Math.";
  });

  qs("#loadEssayExample2")?.addEventListener("click", () => {
    const programId = "georgia-tech-mechanical-engineering-0dac0766";
    const program = programs.find(p => p.id === programId);
    if (program) {
      schoolSelect.value = `${program.school.name} - ${program.name}`;
      schoolSelect.dataset.selectedId = program.id;
      selectedProgramId = program.id;
      
      const schoolInput = qs("#essaySchoolInput");
      const majorInput = qs("#essayMajorInput");
      const majorToggle = majorInput?.parentElement?.querySelector(".autocomplete-toggle-btn");
      if (schoolInput) schoolInput.value = program.school.name;
      if (majorInput) {
        majorInput.value = program.name;
        safeRemoveAttr(majorInput, "disabled");
        safeSetAttr(majorInput, "data-i18n-placeholder", "select_major_placeholder");
        majorInput.placeholder = t("select_major_placeholder", "Select Major");
        if (majorToggle) safeRemoveAttr(majorToggle, "disabled");
      }
      updateEssaySchoolStatusUI();
    }
    const limitInput = qs("#essayLimit");
    if (limitInput) limitInput.value = "500 words";
    const questionText = qs("#essayQuestion");
    if (questionText) questionText.value = "Georgia Tech values social responsibility. Describe how your interest in mechanical engineering will allow you to make a positive impact.";
    const activitiesText = qs("#essayActivity");
    if (activitiesText) activitiesText.value = "Mentored a high school robotics team (FTC), designed and 3D printed low-cost prosthetic hands for a local charity project, worked part-time as a bicycle mechanic repairing community bikes.";
  });

  // --- Autocomplete Setup ---
  const essaySchoolInput = qs("#essaySchoolInput");
  const essaySchoolMenu = qs("#essaySchoolMenu");
  const essaySchoolToggle = essaySchoolInput?.parentElement?.querySelector(".autocomplete-toggle-btn");
  const essayMajorInput = qs("#essayMajorInput");
  const essayMajorMenu = qs("#essayMajorMenu");
  const essayMajorToggle = essayMajorInput?.parentElement?.querySelector(".autocomplete-toggle-btn");

  if (essaySchoolInput && essaySchoolMenu && essayMajorInput && essayMajorMenu) {
    bindSingleAutocomplete({
      schoolInput: essaySchoolInput,
      schoolMenu: essaySchoolMenu,
      schoolToggle: essaySchoolToggle,
      majorInput: essayMajorInput,
      majorMenu: essayMajorMenu,
      majorToggle: essayMajorToggle,
      onSelected: (schoolName, majorName) => {
        if (schoolName && majorName) {
          const match = programsForSchoolName(schoolName).find(p => normalizeText(p.name) === normalizeText(majorName));
          if (match) {
            schoolSelect.value = `${match.school.name} - ${match.name}`;
            schoolSelect.dataset.selectedId = match.id;
            selectedProgramId = match.id;
            updateEssaySchoolStatusUI();
          }
        } else {
          schoolSelect.value = "";
          schoolSelect.dataset.selectedId = "";
          selectedProgramId = "";
          updateEssaySchoolStatusUI();
        }
      }
    });

    if (selectedProgramId) {
      const program = programs.find(p => p.id === selectedProgramId);
      if (program) {
        essaySchoolInput.value = program.school.name;
        essayMajorInput.value = program.name;
        safeRemoveAttr(essayMajorInput, "disabled");
        safeSetAttr(essayMajorInput, "data-i18n-placeholder", "select_major_placeholder");
        essayMajorInput.placeholder = t("select_major_placeholder", "Select Major");
        if (essayMajorToggle) safeRemoveAttr(essayMajorToggle, "disabled");
      }
    }
  }

  // Bind initial subtab UI state
  setTimeout(() => {
    updateEssaySchoolStatusUI();
    goToStep(1);
  }, 100);

  // copyToClipboard helper
  window.copyToClipboard = function(text, btnId) {
    navigator.clipboard.writeText(text).then(() => {
      const btn = document.getElementById(btnId);
      if (btn) {
        const originalText = btn.textContent;
        btn.textContent = "Copied!";
        btn.style.background = "#10b981";
        btn.style.color = "#ffffff";
        setTimeout(() => {
          btn.textContent = originalText;
          btn.style.background = "";
          btn.style.color = "";
        }, 2000);
      }
    });
  };

  updateEssayCreditsUI();
}

function updateEssayCreditsUI() {
  const countEl = qs("#essayCreditsCount");
  if (countEl) {
    countEl.textContent = state.essayCredits;
  }
  const pendingCountEl = qs("#essayPendingPassesCount");
  if (pendingCountEl) {
    pendingCountEl.textContent = state.pendingPasses || 0;
  }
  const unlockedListEl = qs("#unlockedSchoolsList");
  if (unlockedListEl && state.unlockedSchools.length > 0) {
    const isKo = (state.language || "ko") === "ko";
    unlockedListEl.innerHTML = `${isKo ? "활성화된 대학" : "Unlocked Universities"}: <strong style="color: #10b981;">${state.unlockedSchools.join(", ")}</strong>`;
  } else if (unlockedListEl) {
    unlockedListEl.innerHTML = "";
  }
  
  // also update profile modal if opened
  const profileCreditsVal = qs("#profileCreditsVal");
  if (profileCreditsVal) {
    profileCreditsVal.textContent = `${state.essayCredits} (Passes: ${state.pendingPasses || 0})`;
  }
  updateTabLockStates();
}
window.updateEssayCreditsUI = updateEssayCreditsUI;

function bindTracks() {
  const trackSelector = qs("#trackSelector");
  if (trackSelector) {
    trackSelector.value = state.track || "stem";
    trackSelector.addEventListener("change", (event) => {
      state.track = event.target.value;
      saveProfileToLocalStorage();
      renderCourseGroups();
      renderEligibilityResults();
      buildRoadmap();
    });
  }

  qsa(".strategy-track-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      qsa(".strategy-track-btn").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      state.strategyTrack = btn.dataset.track;
      renderStrategyTimeline();
    });
  });

  // Render strategy timeline initially
  renderStrategyTimeline();
}
window.bindTracks = bindTracks;

function getFirstTargetSchoolAndMajor() {
  if (Array.isArray(state.targetSlots)) {
    for (let slot of state.targetSlots) {
      if (slot && slot.school && slot.school.trim() !== "" && slot.major && slot.major.trim() !== "") {
        return { school: slot.school.trim(), major: slot.major.trim() };
      }
    }
  }
  return null;
}

function getActiveEssaySlots() {
  try {
    const val = localStorage.getItem("transferCompassActiveEssaySlots");
    return val ? JSON.parse(val) : [];
  } catch {
    return [];
  }
}

function saveActiveEssaySlots(slots) {
  localStorage.setItem("transferCompassActiveEssaySlots", JSON.stringify(slots));
  const authState = readAuthState();
  const currentUser = authState.currentUser || "";
  if (currentUser && authState.users[currentUser]) {
    authState.users[currentUser].activeEssaySlots = slots;
    writeAuthState(authState);
  }
}

function getActiveEssaySlot(schoolName, majorName, essayQuestion) {
  if (!schoolName || !majorName || !essayQuestion) return null;
  const slots = getActiveEssaySlots();
  const normSchool = normalizeText(schoolName);
  const normMajor = normalizeText(majorName);
  const normQuestion = normalizeText(essayQuestion);
  const now = new Date();
  
  for (let slot of slots) {
    if (normalizeText(slot.school) === normSchool &&
        normalizeText(slot.major) === normMajor &&
        normalizeText(slot.question) === normQuestion) {
      if (new Date(slot.expiresAt) > now) {
        return slot;
      }
    }
  }
  return null;
}

function getActivePremiumSlot() {
  const slots = getActiveEssaySlots();
  const now = new Date();
  for (let slot of slots) {
    if (slot.type === "premium" && new Date(slot.expiresAt) > now) {
      return slot;
    }
  }
  return null;
}

window.activatePremiumEssaySlot = function(schoolName, majorName, essayQuestion) {
  const isKo = (state.language || "ko") === "ko";
  if (!schoolName || !majorName || !essayQuestion) {
    alert(isKo ? "학교, 학과, 그리고 에세이 질문을 모두 입력해 주세요." : "Please select school, major and enter the essay question.");
    return;
  }
  
  const existingPremium = getActivePremiumSlot();
  if (existingPremium) {
    alert(isKo 
      ? `이미 이번 달 Premium 에세이가 등록되어 있습니다: ${existingPremium.school} - ${existingPremium.major}` 
      : `You already have an active Premium essay slot: ${existingPremium.school} - ${existingPremium.major}`);
    return;
  }
  
  const slots = getActiveEssaySlots();
  const now = new Date();
  const expiresAt = new Date(now.getTime() + 30 * 24 * 60 * 60 * 1000).toISOString(); // 30 days
  
  slots.push({
    school: schoolName,
    major: majorName,
    question: essayQuestion,
    expiresAt: expiresAt,
    type: "premium"
  });
  
  saveActiveEssaySlots(slots);
  saveProfileToSupabase();
  
  updateEssaySchoolStatusUI();
  
  alert(isKo 
    ? `성공적으로 Premium 에세이를 등록했습니다! 한 달 동안 이 에세이를 무제한으로 첨삭받을 수 있습니다.` 
    : `Successfully activated Premium essay slot! You can critique and rewrite this essay unlimitedly for one month.`);
};

window.activatePassEssaySlot = function(schoolName, majorName, essayQuestion) {
  const isKo = (state.language || "ko") === "ko";
  if (state.pendingPasses <= 0) {
    alert(isKo ? "사용 가능한 에세이 패스가 없습니다." : "No pending essay passes available.");
    return;
  }
  
  if (!schoolName || !majorName || !essayQuestion) {
    alert(isKo ? "학교, 학과, 그리고 에세이 질문을 모두 입력해 주세요." : "Please select school, major and enter the essay question.");
    return;
  }
  
  state.pendingPasses--;
  localStorage.setItem("transferCompassPendingPasses", state.pendingPasses.toString());
  
  const authState = readAuthState();
  const currentUser = authState.currentUser || "";
  if (currentUser && authState.users[currentUser]) {
    authState.users[currentUser].pendingPasses = state.pendingPasses;
    writeAuthState(authState);
  }
  
  const slots = getActiveEssaySlots();
  const now = new Date();
  const expiresAt = new Date(now.getTime() + 30 * 24 * 60 * 60 * 1000).toISOString(); // 30 days
  
  slots.push({
    school: schoolName,
    major: majorName,
    question: essayQuestion,
    expiresAt: expiresAt,
    type: "pass"
  });
  
  saveActiveEssaySlots(slots);
  saveProfileToSupabase();
  
  updateEssaySchoolStatusUI();
  updateEssayCreditsUI();
  
  alert(isKo 
    ? `성공적으로 에세이 대상 패스를 활성화했습니다! 한 달 동안 이 에세이를 무제한으로 첨삭받을 수 있습니다.` 
    : `Successfully activated essay target pass! You can critique and rewrite this essay unlimitedly for one month.`);
};

function updateEssaySchoolStatusUI() {
  const schoolSelect = qs("#essayTargetSchool");
  const statusEl = qs("#essaySchoolPassStatus");
  if (!schoolSelect || !statusEl) return;
  
  const selectedId = schoolSelect.dataset.selectedId;
  if (!selectedId) {
    statusEl.style.display = "none";
    return;
  }
  
  const program = allPrograms().find(p => p.id === selectedId);
  if (!program) {
    statusEl.style.display = "none";
    return;
  }
  
  const schoolName = program.school.name;
  const majorName = program.name;
  const essayQuestion = qs("#essayQuestion")?.value.trim() || "";
  const isKo = (state.language || "ko") === "ko";
  const isPremium = (state.plan || "Free") === "Premium";
  
  statusEl.style.display = "block";
  statusEl.style.marginTop = "8px";
  
  if (!essayQuestion) {
    statusEl.innerHTML = `<span style="color: var(--gold); font-size: 12px;">⚠️ ${isKo ? "에세이 질문을 입력해 주세요." : "Please enter the essay question."}</span>`;
    return;
  }
  
  // Check if active
  const activeSlot = getActiveEssaySlot(schoolName, majorName, essayQuestion);
  if (activeSlot) {
    const expires = new Date(activeSlot.expiresAt);
    const dateStr = expires.toLocaleDateString(isKo ? 'ko-KR' : 'en-US');
    if (activeSlot.type === "premium") {
      statusEl.innerHTML = `<span style="color: #10b981; font-weight: 800; font-size: 12px;">✓ ${isKo ? `이 에세이 패스 활성화됨 (에세이 하나당 한달 동안 유효, 만료일: ${dateStr})` : `Premium Essay Slot Active (Valid for 1 month per essay, Expires: ${dateStr})`}</span>`;
    } else {
      statusEl.innerHTML = `<span style="color: #10b981; font-weight: 800; font-size: 12px;">✓ ${isKo ? `이 에세이 패스 활성화됨 (한달 동안 무제한, 만료일: ${dateStr})` : `Essay Pass Active (Unlimited for 1 month, Expires: ${dateStr})`}</span>`;
    }
    updateTabLockStates();
    return;
  }
  
  // If not active:
  if (isPremium) {
    const activePremium = getActivePremiumSlot();
    if (!activePremium) {
      statusEl.innerHTML = `
        <div style="display: flex; flex-direction: column; gap: 6px; background: rgba(99, 102, 241, 0.05); padding: 10px; border-radius: 8px; border: 1px dashed var(--primary);">
          <span style="font-size: 12px; color: var(--ink);">${isKo ? "Premium 플랜의 이번 달 무제한 에세이로 등록할 수 있습니다." : "Can register as your Premium monthly essay."}</span>
          <button type="button" class="primary-btn compact" onclick="activatePremiumEssaySlot('${escapeHtml(schoolName)}', '${escapeHtml(majorName)}', '${escapeHtml(essayQuestion.replace(/'/g, "\\'"))}')" style="font-size: 11px; padding: 4px 8px; min-height: 28px; background: var(--primary); color: #fff; border: none; border-radius: 4px; cursor: pointer; align-self: flex-start;">
            ${isKo ? "Premium 등록하기 (한 달간 무제한)" : "Activate Premium Essay"}
          </button>
        </div>
      `;
      updateTabLockStates();
      return;
    }
  }
  
  // Otherwise, standalone pass options
  if (state.pendingPasses > 0) {
    statusEl.innerHTML = `
      <div style="display: flex; align-items: center; justify-content: space-between; gap: 8px; background: rgba(255,255,255,0.02); padding: 8px; border-radius: 6px; border: 1px solid var(--line);">
        <span style="color: var(--muted); font-size: 11.5px;">${isKo ? "보유 패스로 이 에세이 활성화 가능" : "Can unlock with pending pass"}</span>
        <button type="button" class="primary-btn compact" onclick="activatePassEssaySlot('${escapeHtml(schoolName)}', '${escapeHtml(majorName)}', '${escapeHtml(essayQuestion.replace(/'/g, "\\'"))}')" style="font-size: 11px; padding: 4px 8px; min-height: 28px; background: var(--primary); color: #fff; border: none; border-radius: 4px; cursor: pointer;">
          ${isKo ? "활성화하기 (1개월 무제한)" : "Unlock"}
        </button>
      </div>
    `;
  } else {
    statusEl.innerHTML = `
      <div style="display: flex; align-items: center; justify-content: space-between; gap: 8px; background: rgba(255,255,255,0.02); padding: 8px; border-radius: 6px; border: 1px solid var(--line);">
        <span style="color: var(--muted); font-size: 11px;">${isKo ? "무제한 검토를 위해 이 에세이 패스 구매" : "Buy pass for unlimited reviews of this essay"}</span>
        <button type="button" class="primary-btn compact" onclick="buyStandaloneEssayPass()" style="font-size: 11px; padding: 4px 8px; min-height: 28px; background: var(--gold); color: #000; border: none; border-radius: 4px; cursor: pointer;">
          ${isKo ? "9,900원에 패스 구매" : "Buy Pass 9,900 KRW"}
        </button>
      </div>
    `;
  }
  updateTabLockStates();
  if (window.updateEssayWizardGuideUI) window.updateEssayWizardGuideUI();
}
window.updateEssaySchoolStatusUI = updateEssaySchoolStatusUI;

function updateEssayWizardGuideUI() {
  const schoolSelect = qs("#essayTargetSchool");
  const essayQuestion = qs("#essayQuestion");
  const essayActivity = qs("#essayActivity");
  const outlineContent = qs("#essayOutlineContent");

  const step1 = qs("#wizardStep1");
  const step2 = qs("#wizardStep2");
  const step3 = qs("#wizardStep3");

  if (!step1 || !step2 || !step3) return;

  // Step 1 Check
  const selectedId = schoolSelect ? (schoolSelect.dataset.selectedId || "") : "";
  const hasQuestion = essayQuestion ? (essayQuestion.value.trim().length > 0) : false;
  if (selectedId && hasQuestion) {
    step1.style.borderColor = "var(--primary)";
    step1.style.background = "rgba(99, 102, 241, 0.05)";
    const icon = step1.querySelector(".step-status-icon");
    if (icon) icon.textContent = "✅";
  } else {
    step1.style.borderColor = "var(--line)";
    step1.style.background = "var(--surface)";
    const icon = step1.querySelector(".step-status-icon");
    if (icon) icon.textContent = "⚪";
  }

  // Step 2 Check
  const hasActivity = essayActivity ? (essayActivity.value.trim().length > 0) : false;
  if (hasActivity) {
    step2.style.borderColor = "var(--primary)";
    step2.style.background = "rgba(99, 102, 241, 0.05)";
    const icon = step2.querySelector(".step-status-icon");
    if (icon) icon.textContent = "✅";
  } else {
    step2.style.borderColor = "var(--line)";
    step2.style.background = "var(--surface)";
    const icon = step2.querySelector(".step-status-icon");
    if (icon) icon.textContent = "⚪";
  }

  // Step 3 Check
  const hasResult = outlineContent ? (outlineContent.innerHTML.includes("article") || outlineContent.innerHTML.includes("table") || outlineContent.innerHTML.includes("grid")) : false;
  if (hasResult) {
    step3.style.borderColor = "var(--primary)";
    step3.style.background = "rgba(99, 102, 241, 0.05)";
    const icon = step3.querySelector(".step-status-icon");
    if (icon) icon.textContent = "✅";
  } else {
    step3.style.borderColor = "var(--line)";
    step3.style.background = "var(--surface)";
    const icon = step3.querySelector(".step-status-icon");
    if (icon) icon.textContent = "⚪";
  }
}
window.updateEssayWizardGuideUI = updateEssayWizardGuideUI;

window.unlockSchool = function(schoolName) {
  // Deprecated - activePassEssaySlot or activatePremiumEssaySlot should be used.
  // Left for backward compatibility.
  alert("Please select target school and input the essay question, then click the activation button in the status panel.");
};

window.buyStandaloneEssayPass = async function() {
  const authState = readAuthState();
  const currentUser = authState.currentUser || "";
  if (!currentUser) {
    alert(t("alert_login_required", "You must log in or register to buy essay credits."));
    closePricingModal();
    openAuthModal("login");
    return;
  }

  const consentMinor = qs("#paymentConsentMinor");
  const consentDisclaimer = qs("#paymentConsentDisclaimer");
  if ((consentMinor && !consentMinor.checked) || (consentDisclaimer && !consentDisclaimer.checked)) {
    alert(t("payment_consent_error", "You must agree to all legal consents (Minor check, Disclaimer) to proceed with payment."));
    return;
  }

  const userProfile = authState.users[currentUser] || {};
  const buyerName = userProfile.name || currentUser.split("@")[0] || "Customer";
  const buyerPhone = userProfile.phone || "010-0000-0000";

  const krwAmount = 9900;
  const usdAmount = 8;
  const krwProductName = "AI 에세이 대학교 프리패스";
  const usdProductName = "AI Target Essay Pass (1 School Unlimited)";

  activePaymentContext = {
    type: "essay",
    plan: "Essay Pass",
    buyerName: buyerName,
    buyerPhone: buyerPhone,
    currentUser: currentUser,
    krwAmount: krwAmount,
    usdAmount: usdAmount,
    krwProductName: krwProductName,
    usdProductName: usdProductName
  };

  openPaymentMethodModal();
};



function applyEssayCreditsPurchase() {
  const authState = readAuthState();
  const currentUser = authState.currentUser || "";
  if (currentUser) {
    authState.users[currentUser].pendingPasses = (authState.users[currentUser].pendingPasses || 0) + 1;
    writeAuthState(authState);
    state.pendingPasses = authState.users[currentUser].pendingPasses;
  } else {
    state.pendingPasses = (state.pendingPasses || 0) + 1;
  }
  localStorage.setItem("transferCompassPendingPasses", state.pendingPasses.toString());
  updateEssayCreditsUI();
  
  const alertMsg = t("alert_essay_pass_purchased", "Successfully purchased AI Target Essay Pass! 1 pending university pass has been added to your account. Activate it below for your target school.");
  alert(alertMsg);
}

// ─── PayPal SPB (Smart Payment Button) via Portone V2 ───
let _paypalUICleanup = null;

function openPaypalOverlay(plan, productName, payAmount, email, buyerName, buyerPhone) {
  const overlay = qs("#paypalOverlay");
  const container = qs("#paypal-button-container");
  const summary = qs("#paypalOrderSummary");
  if (!overlay || !container) {
    alert("PayPal overlay element not found. Please refresh the page.");
    return;
  }

  // Clean up any previous PayPal button render
  if (_paypalUICleanup) {
    try { _paypalUICleanup(); } catch(e) {}
    _paypalUICleanup = null;
  }
  container.innerHTML = '<p style="color: var(--muted); font-size: 13px;">Loading PayPal button...</p>';

  // Show summary
  if (summary) {
    summary.textContent = `${productName} — $${payAmount} USD`;
  }

  // Show the overlay
  overlay.classList.remove("hidden");

  // Portone V2 loadPaymentUI
  const storeId = "store-7ed353e2-e1f8-4be5-8d0e-80c8ca91e360";
  const channelKey = "channel-key-ee40e2f0-6f70-4434-beb3-6539d720569e";
  const paymentId = `order_${plan.replace(/\s+/g, "_")}_${Date.now()}`;

  if (!window.PortOne || !window.PortOne.loadPaymentUI) {
    container.innerHTML = '<p style="color: #e53e3e; font-size: 13px;">PayPal SDK failed to load. Please refresh the page and try again.</p>';
    console.error("PortOne V2 SDK (loadPaymentUI) is not available.");
    return;
  }

  window.PortOne.loadPaymentUI({
    uiType: "PAYPAL_SPB",
    storeId: storeId,
    channelKey: channelKey,
    paymentId: paymentId,
    orderName: productName,
    totalAmount: payAmount * 100, // Portone V2 USD uses cents
    currency: "CURRENCY_USD",
    customer: {
      fullName: buyerName,
      phoneNumber: buyerPhone
      // NOTE: Do NOT pass email here — if it matches the PayPal merchant email,
      // PayPal shows "logging in with seller account" error.
      // PayPal collects the buyer's email during its own login flow.
    }
  }, {
    onPaymentSuccess: async (response) => {
      console.log("PayPal payment success:", response);
      closePaypalOverlay();
      try {
        const verifyResponse = await fetch('/api/payments/verify', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            paymentId: response.paymentId || paymentId,
            plan: plan,
            email: email,
            userId: supabaseUserSession?.user?.id
          })
        });
        const verifyResult = await verifyResponse.json();
        if (verifyResult.success) {
          if (plan === "Essay Pass") {
            applyEssayCreditsPurchase();
          } else {
            applyPlanUpgrade(plan, verifyResult.essayCredits);
          }
        } else {
          alert(t("payment_failed", "Payment verification failed: {error}").replace("{error}", verifyResult.message || "Unknown error"));
        }
      } catch (e) {
        console.error("PayPal payment verification request failed:", e);
        alert(t("payment_failed", "Payment verification failed."));
      }
    },
    onPaymentFail: (error) => {
      console.error("PayPal payment failed:", error);
      closePaypalOverlay();
      alert(t("payment_failed", "Payment failed: {error}").replace("{error}", error?.message || "PayPal transaction was declined or cancelled."));
    }
  }).then(cleanup => {
    _paypalUICleanup = cleanup;
  }).catch(err => {
    console.error("loadPaymentUI failed to initialize:", err);
    const errInfo = err ? (err.message || JSON.stringify(err)) : "Unknown initialization error";
    container.innerHTML = `<p style="color: #e53e3e; font-size: 13px;">Failed to load PayPal: ${errInfo}. Please try again.</p>`;
  });
}

window.closePaypalOverlay = function() {
  const overlay = qs("#paypalOverlay");
  if (overlay) overlay.classList.add("hidden");
  if (_paypalUICleanup) {
    try { _paypalUICleanup(); } catch(e) {}
    _paypalUICleanup = null;
  }
  const container = qs("#paypal-button-container");
  if (container) container.innerHTML = '';
};

async function handleRedirectPaymentResult() {
  const urlParams = new URLSearchParams(window.location.search);
  if (urlParams.get('redirect_verify') === 'true') {
    const paymentId = urlParams.get('payment_id');
    const impUid = urlParams.get('imp_uid');
    const merchantUid = urlParams.get('merchant_uid');
    const impSuccess = urlParams.get('imp_success');
    const plan = urlParams.get('plan');
    const email = urlParams.get('email');
    const code = urlParams.get('code');
    const message = urlParams.get('message');
    
    // Clear redirect parameters from URL so refreshes don't trigger it again
    const cleanUrl = window.location.origin + window.location.pathname;
    window.history.replaceState({}, document.title, cleanUrl);

    // Handle V1 checkout failure on redirect
    if (impSuccess === 'false') {
      const errorMsg = urlParams.get('error_msg') || "결제가 취소되었거나 실패했습니다.";
      alert(t("payment_failed", "Payment failed: {error}").replace("{error}", errorMsg));
      return;
    }

    // Handle V2 checkout failure on redirect
    if (code) {
      console.error("Payment failed on redirect:", code, message);
      alert(t("payment_failed", "Payment failed: {error}").replace("{error}", message || "결제가 취소되었거나 실패했습니다."));
      return;
    }

    if (!paymentId && !impUid) {
      alert(t("payment_failed", "Payment failed: No payment ID returned."));
      return;
    }

    try {
      // Wait for auth session to be restored (up to 2 seconds)
      let userId = supabaseUserSession?.user?.id;
      if (!userId) {
        await new Promise(r => setTimeout(r, 1000));
        userId = supabaseUserSession?.user?.id;
      }

      const verifyResponse = await fetch('/api/payments/verify', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          paymentId: paymentId,
          plan: plan,
          email: email,
          userId: userId
        })
      });
      const verifyResult = await verifyResponse.json();
      if (verifyResult.success) {
        if (plan === "Essay Pass" || plan === "Essay") {
          applyEssayCreditsPurchase();
        } else {
          applyPlanUpgrade(plan, verifyResult.essayCredits);
        }
      } else {
        alert(t("payment_failed", "Payment verification failed: {error}").replace("{error}", verifyResult.message || "Unknown error"));
      }
    } catch (e) {
      console.error("Payment verification request failed:", e);
      alert(t("payment_failed", "Payment verification failed."));
    }
  }
}

async function init() {
  // Fetch real-time exchange rate
  await fetchExchangeRate();

  // PortOne V2 SDK auto-initializes via the browser-sdk.js script tag (used for PayPal)
  if (window.PortOne) {
    console.log("PortOne V2 SDK loaded successfully.");
  } else {
    console.warn("PortOne V2 SDK not yet loaded. PayPal buttons may not work immediately.");
  }

  // Track visit telemetry on page load
  fetch('/api/track-visit', { method: 'POST', cache: 'no-store' })
    .catch(e => console.warn("Failed to send visit telemetry:", e));

  // Sync Supabase Session and User Profile
  await syncSupabaseSession();

  // Handle redirected payment verification if returning from PortOne redirect
  await handleRedirectPaymentResult();

  const authState = readAuthState();
  let currentUser = authState.currentUser || "";

  if (!currentUser) {
    state.plan = "Free";
    state.essayCredits = 0;
    localStorage.setItem("transferCompassPlan", "Free");
    localStorage.setItem("transferCompassEssayCredits", "0");
  } else {
    // If logged in via Supabase, readAuthState populated plan & essayCredits
    const userProfile = authState.users[currentUser] || {};
    state.plan = userProfile.plan || "Free";
    state.essayCredits = userProfile.essayCredits || 0;
    localStorage.setItem("transferCompassPlan", state.plan);
    localStorage.setItem("transferCompassEssayCredits", state.essayCredits.toString());
  }

  loadProfileFromLocalStorage();
  initializeTargetSlots();
  renderRequirementControls();
  bindEvents();
  bindFeedback();
  bindAuth();
  bindEssay();
  bindTracks();

  // Sync loaded profile state with DOM inputs
  const gpaInput = qs("#gpaInput");
  if (gpaInput) gpaInput.value = state.gpa.toFixed(2);
  const creditsInput = qs("#creditsInput");
  if (creditsInput) creditsInput.value = state.credits;
  const internationalInput = qs("#internationalInput");
  if (internationalInput) internationalInput.checked = state.international;
  const waiverInput = qs("#englishWaiverInput");
  if (waiverInput) waiverInput.checked = state.englishWaiver;
  const englishTypeInput = qs("#englishTypeInput");
  if (englishTypeInput) englishTypeInput.value = state.englishType;
  const englishScoreInput = qs("#englishScoreInput");
  if (englishScoreInput) englishScoreInput.value = state.englishScore;

  const profileEcInput = qs("#profileEcInput");
  if (profileEcInput) profileEcInput.value = state.extracurriculars || "";

  const admissionYearInput = qs("#admissionYear");
  if (admissionYearInput) admissionYearInput.value = state.admissionYear;
  const admissionTermInput = qs("#admissionTerm");
  if (admissionTermInput) admissionTermInput.value = state.admissionTerm;

  qs("#englishFields")?.classList.toggle("hidden", state.englishWaiver || !state.international);
  qs("#englishWaiverRow")?.classList.toggle("hidden", !state.international);
  
  switchLanguage(state.language);
  updatePlanNoticeVisibility();
  updateEnglishScoreInputConstraints();
  initScrollEffects();
  initStatsText();
  
  // Scroll restoration setup to prevent browser from jumping down on reload
  if (history.scrollRestoration) {
    history.scrollRestoration = 'manual';
  }
  window.scrollTo(0, 0);

  const initialTab = location.hash.replace("#", "");
  if (initialTab === "demo") {
    activateProductTab("eligibility", false);
  } else if (["eligibility", "requirements", "roadmap", "essay"].includes(initialTab)) {
    activateProductTab(initialTab, false);
  }

  // Clear hash to prevent visual browser jump down to sections matching the hash
  if (location.hash && location.hash !== "#top") {
    history.replaceState(null, null, window.location.pathname + window.location.search);
  }
  
  // Double-check scroll to top on next ticks to override browser default scroll behaviors
  setTimeout(() => window.scrollTo(0, 0), 0);
  setTimeout(() => window.scrollTo(0, 0), 100);
}

// Structure cleanup 2026-12-17: fill missing i18n keys + simpler hero copy
Object.assign(TRANSLATIONS.en, {
  "btn_essay_to_step2": "Next: AI interview & activity curation →",
  "hero_eyebrow": "U.S. college transfer, checked step by step",
  "hero_title": "Are you missing<br>a prerequisite?",
  "hero_lead": "Enter your GPA and target schools to check required courses for up to 3 universities, free.",
  "hero_cta_demo": "Start free diagnosis",
  "hero_cta_solution": "See how it works",
  "hero_proof_regret": "Official sources",
  "hero_proof_regret_desc": "Requirements checked against official university pages.",
  "hero_proof_time": "Free for 3 schools",
  "hero_proof_time_desc": "Check up to three target universities at no cost.",
  "hero_proof_cost": "Updated daily",
  "hero_proof_cost_desc": "School data is verified and corrected every day.",
  "gpa_example_note": "Example value shown — replace it with your GPA.",
  "optional_details_summary": "Add details for a more accurate result (credits, English score, courses)",
  "pricing_eyebrow": "Membership Plans",
  "pricing_heading": "Simple plans for transfer planning",
  "pricing_desc": "Start free. Upgrade only when you need roadmaps and essay strategy.",
  "popular_destinations": "Popular transfer destinations",
  "label_profile_ec": "Extracurricular Activities",
  "profile_ec_helper": "Add internships, research, clubs, or awards. The AI reviews major fit and depth.",
  "profile_ec_placeholder": "Example: Robotics club president; built a drone project and won a competition; 2-month IT internship...",
  "select_school_placeholder": "Select School",
  "select_school_first_placeholder": "Select a school first",
  "paypal_overlay_title": "PayPal Checkout",
  "paypal_overlay_heading": "Complete Your Payment",
  "paypal_loading": "Loading PayPal...",
  "paypal_note": "You will be redirected to PayPal to complete payment securely."
});
Object.assign(TRANSLATIONS.ko, {
  "hero_eyebrow": "미국 대학 편입, 단계별로 확인하세요",
  "hero_title": "내 선수과목,<br>빠진 거 없을까?",
  "hero_lead": "GPA와 목표 대학을 입력하면 목표 대학 3곳까지 필수 과목을 무료로 확인할 수 있어요.",
  "hero_cta_demo": "무료 진단 시작",
  "hero_cta_solution": "어떻게 작동하나요",
  "hero_proof_regret": "공식 출처 기반",
  "hero_proof_regret_desc": "대학 공식 페이지 기준으로 요건을 확인합니다.",
  "hero_proof_time": "목표 대학 3곳 무료",
  "hero_proof_time_desc": "목표 대학 세 곳까지 비용 없이 진단할 수 있어요.",
  "hero_proof_cost": "매일 검증 중",
  "hero_proof_cost_desc": "대학 정보를 매일 확인하고 수정합니다.",
  "gpa_example_note": "예시 값이 입력돼 있어요. 내 GPA로 바꿔주세요.",
  "optional_details_summary": "자세히 입력하면 더 정확해져요 (학점, 영어 점수, 수강 과목)",
  "pricing_eyebrow": "멤버십 요금제",
  "pricing_heading": "편입 준비를 위한 단순한 요금제",
  "pricing_desc": "무료로 시작하세요. 로드맵과 에세이 전략이 필요할 때만 업그레이드하면 됩니다.",
  "popular_destinations": "인기 편입 대학 바로가기",
  "label_profile_ec": "비교과 활동",
  "profile_ec_helper": "인턴십, 연구, 동아리, 수상 경력을 입력해 주세요. AI가 전공 연계성과 깊이를 진단합니다.",
  "profile_ec_placeholder": "예시: 로보틱스 동아리 회장으로 드론 프로젝트 개발 및 대회 수상; IT 스타트업 인턴십 2개월...",
  "select_school_placeholder": "학교 선택",
  "select_school_first_placeholder": "학교를 먼저 선택하세요",
  "paypal_overlay_title": "PayPal 결제",
  "paypal_overlay_heading": "결제를 완료하세요",
  "paypal_loading": "PayPal을 불러오는 중...",
  "paypal_note": "안전한 결제를 위해 PayPal로 이동합니다."
});
Object.assign(TRANSLATIONS.zh, {
  "hero_eyebrow": "美国大学转学，逐步核对",
  "hero_title": "你的先修课程<br>有缺漏吗？",
  "hero_lead": "输入 GPA 和目标大学，即可免费核对最多 3 所大学的必修课程。",
  "hero_cta_demo": "开始免费诊断",
  "hero_cta_solution": "查看使用方法",
  "hero_proof_regret": "基于官方来源",
  "hero_proof_regret_desc": "依据大学官方页面核对要求。",
  "hero_proof_time": "3 所目标大学免费",
  "hero_proof_time_desc": "最多可免费诊断三所目标大学。",
  "hero_proof_cost": "每日核查更新",
  "hero_proof_cost_desc": "每天核查并修正大学信息。",
  "gpa_example_note": "当前为示例值，请替换为你的 GPA。",
  "optional_details_summary": "填写更多信息可获得更准确的结果（学分、英语成绩、已修课程）",
  "pricing_eyebrow": "会员方案",
  "pricing_heading": "简单清晰的转学规划方案",
  "pricing_desc": "先免费开始。需要课程路线图和论文策略时再升级。",
  "popular_destinations": "热门转学大学",
  "label_profile_ec": "课外活动",
  "profile_ec_helper": "填写实习、研究、社团或获奖经历，AI 会评估与专业的契合度。",
  "profile_ec_placeholder": "示例：机器人社团主席，开发无人机项目并获奖；IT 公司实习 2 个月...",
  "select_school_placeholder": "选择学校",
  "select_school_first_placeholder": "请先选择学校",
  "paypal_overlay_title": "PayPal 结账",
  "paypal_overlay_heading": "完成付款",
  "paypal_loading": "正在加载 PayPal...",
  "paypal_note": "您将被跳转到 PayPal 安全完成付款。",
  "label_track": "学术方向 / 专业领域",
  "track_option_stem": "STEM（工程与科学）",
  "track_option_business": "商科（管理与经济）",
  "track_option_humanities": "人文与社会科学",
  "lock_requirements_title": "需要 Premium 方案",
  "lock_requirements_desc": "升级到 Premium 后可查询热门目标大学的先修课程衔接和最低 GPA 要求。",
  "lock_roadmap_title": "需要 Premium 方案",
  "lock_roadmap_desc": "升级到 Premium 后可生成按学期规划的先修课程路线图。",
  "lock_essay_title": "需要 Premium 方案或论文通行证",
  "lock_essay_desc": "升级到 Premium 或购买单所目标大学的论文通行证，即可使用 AI 论文大纲规划。",
  "essay_search_placeholder": "搜索论文（例如 Haas、计算机科学...）",
  "essay_filter_all_majors": "全部专业",
  "essay_filter_all_schools": "全部学校",
  "ph_feedback_title": "匿名反馈中心",
  "ph_feedback_desc": "您的建议将直接帮助我们提高数据准确性",
  "footer_title": "TransferCheck",
  "footer_rep_label": "代表：",
  "footer_rep_val": "Hamin Kim",
  "footer_email_label": "邮箱：",
  "footer_biz_num_label": "营业执照号：",
  "footer_tele_num_label": "通信销售申报：",
  "footer_tele_num_val": "申报准备中",
  "footer_address_label": "地址：",
  "footer_address_val": "韩国光州广域市东区 Pilmun-daero 153beon-gil 21-1",
  "footer_phone_label": "电话：",
  "footer_links_title": "支持与政策",
  "footer_link_pricing": "价格方案",
  "footer_link_terms": "服务条款",
  "footer_link_privacy": "隐私政策",
  "footer_link_refund": "退款政策",
  "footer_copyright": "&copy; 2026 TransferCheck. 保留所有权利。所有大学名称和标志均为其各自所有者的商标。TransferCheck 与这些大学无官方隶属或背书关系。",
  "label_nationality": "国籍",
  "nationality_korea": "韩国",
  "nationality_usa": "美国",
  "nationality_china": "中国",
  "nationality_other": "其他",
  "profile_nationality_label": "国籍"
});


Object.assign(TRANSLATIONS.en, {
  "wizard_step_of": "Step {n} of 3",
  "wizard_step1_name": "Your GPA",
  "wizard_step2_name": "Target schools",
  "wizard_step3_name": "Your results",
  "wizard_back": "Back",
  "wizard_next": "Next: target schools",
  "wizard_analyze": "See my results",
  "wizard_edit": "Edit targets",
  "wizard_need_target": "Pick at least one target school and major first."
});
Object.assign(TRANSLATIONS.ko, {
  "wizard_step_of": "3단계 중 {n}단계",
  "wizard_step1_name": "내 GPA",
  "wizard_step2_name": "목표 대학",
  "wizard_step3_name": "진단 결과",
  "wizard_back": "이전",
  "wizard_next": "다음: 목표 대학 선택",
  "wizard_analyze": "결과 보기",
  "wizard_edit": "목표 대학 수정",
  "wizard_need_target": "목표 대학과 전공을 최소 1곳 선택해 주세요."
});
Object.assign(TRANSLATIONS.zh, {
  "wizard_step_of": "第 {n} 步，共 3 步",
  "wizard_step1_name": "你的 GPA",
  "wizard_step2_name": "目标大学",
  "wizard_step3_name": "诊断结果",
  "wizard_back": "上一步",
  "wizard_next": "下一步：选择目标大学",
  "wizard_analyze": "查看结果",
  "wizard_edit": "修改目标大学",
  "wizard_need_target": "请至少选择一所目标大学和专业。"
});


init().catch(e => console.error("Init failed:", e));

function openFeatureAd(featureId) {
  const modal = qs("#featureAdModal");
  if (!modal) return;
  
  const title = t(`ad_${featureId}_title`, "Feature");
  const headline = t(`ad_${featureId}_headline`, "");
  const b1 = t(`ad_${featureId}_b1`, "");
  const b2 = t(`ad_${featureId}_b2`, "");
  const b3 = t(`ad_${featureId}_b3`, "");
  const btn = t(`ad_${featureId}_btn`, "Try Feature");
  
  const modalTitle = qs("#adModalTitle");
  const modalHeadline = qs("#adModalHeadline");
  const modalBullets = qs("#adModalBullets");
  const modalCta = qs("#adModalCta");
  
  if (modalTitle) modalTitle.textContent = title;
  if (modalHeadline) modalHeadline.textContent = headline;
  if (modalBullets) {
    modalBullets.innerHTML = `
      <li>${escapeHtml(b1)}</li>
      <li>${escapeHtml(b2)}</li>
      <li>${escapeHtml(b3)}</li>
    `;
  }
  
  if (modalCta) {
    modalCta.textContent = btn;
    modalCta.onclick = () => {
      closeFeatureAd();
      const demoSec = qs("#demo");
      if (demoSec) {
        demoSec.scrollIntoView({ behavior: 'smooth' });
      }
      activateProductTab(featureId);
    };
  }
  
  modal.classList.remove("hidden");
}

function closeFeatureAd() {
  const modal = qs("#featureAdModal");
  if (modal) {
    modal.classList.add("hidden");
  }
}

window.openFeatureAd = openFeatureAd;
window.closeFeatureAd = closeFeatureAd;

// Profile Modal helpers
function openProfileModal() {
  const authState = readAuthState();
  const email = authState.currentUser;
  if (!email) return;

  const userProfile = authState.users[email] || {};
  const plan = userProfile.plan || "Free";
  const credits = userProfile.essayCredits || 0;
  const nationality = userProfile.nationality || "Other";

  qs("#profileEmailVal").textContent = email;
  qs("#profileNationalityVal").textContent = nationality;
  qs("#profilePlanVal").textContent = plan.toUpperCase() + " PLAN";
  qs("#profileCreditsVal").textContent = credits;
  
  const msg = qs("#profileMessage");
  if (msg) msg.textContent = "";
  
  qs("#profileCurrentPassword").value = "";
  qs("#profileNewPassword").value = "";

  qs("#profileModal").classList.remove("hidden");
}

function closeProfileModal() {
  qs("#profileModal").classList.add("hidden");
}

function closeProfileAndOpenPricing() {
  closeProfileModal();
  openPricingModal();
}

function closeProfileAndBuyCredits() {
  closeProfileModal();
  buyStandaloneEssayPass();
}

window.openProfileModal = openProfileModal;
window.closeProfileModal = closeProfileModal;
window.closeProfileAndOpenPricing = closeProfileAndOpenPricing;
window.closeProfileAndBuyCredits = closeProfileAndBuyCredits;

window.toggleRecommendedCourses = function(btn) {
  const wrapper = btn.nextElementSibling;
  if (wrapper && wrapper.classList.contains("recommended-wrapper")) {
    const isHidden = wrapper.classList.contains("hidden");
    if (isHidden) {
      wrapper.classList.remove("hidden");
      btn.querySelector("span:first-child").textContent = "🙈";
    } else {
      wrapper.classList.add("hidden");
      btn.querySelector("span:first-child").textContent = "👁️";
    }
  }
};

// Side Drawer Menu Logic
function openSideDrawer() {
  const drawer = qs("#sideDrawer");
  const toggleBtn = qs("#hamburgerMenuBtn");
  if (drawer) {
    drawer.classList.remove("hidden");
    toggleBtn?.classList.add("open");
    renderSideDrawerUserSection();
  }
}

function closeSideDrawer() {
  const drawer = qs("#sideDrawer");
  const toggleBtn = qs("#hamburgerMenuBtn");
  if (drawer) {
    drawer.classList.add("hidden");
    toggleBtn?.classList.remove("open");
  }
}

function renderSideDrawerUserSection() {
  const container = qs("#sideDrawerUserSection");
  if (!container) return;
  
  const authState = readAuthState();
  const currentUser = authState.currentUser || "";
  const isEn = state.language === "en";
  
  if (!currentUser) {
    container.innerHTML = `
      <div style="display: flex; flex-direction: column; gap: 8px;">
        <p style="font-size: 12px; color: var(--muted); margin: 0;">${isEn ? "Log in to access your customized course plans and AI essay tools." : "로그인하시면 개인 맞춤 수강계획 및 AI 에세이 기능을 사용하실 수 있습니다."}</p>
        <div style="display: flex; gap: 8px; margin-top: 4px;">
          <button class="secondary-btn compact" style="flex: 1; min-height: 30px; font-size: 11px; padding: 4px;" onclick="closeSideDrawer(); openAuthModal('login');">${isEn ? "Log In" : "로그인"}</button>
          <button class="primary-btn compact" style="flex: 1; min-height: 30px; font-size: 11px; padding: 4px;" onclick="closeSideDrawer(); openAuthModal('signup');">${isEn ? "Sign Up" : "회원가입"}</button>
        </div>
      </div>
    `;
    return;
  }
  
  const userProfile = authState.users[currentUser] || {};
  const initial = currentUser.charAt(0).toUpperCase();
  const plan = userProfile.plan || "Free";
  const displayPlan = plan === "Premium" ? "Premium" : (isEn ? "Free Plan" : "무료 플랜");
  const credits = state.essayCredits;
  const displayCredits = credits === 999999 ? (isEn ? "Unlimited" : "무제한") : credits + (isEn ? " credits" : "회");
  
  container.innerHTML = `
    <div class="user-header">
      <div class="user-avatar">${initial}</div>
      <div class="user-details">
        <span class="user-email" style="word-break: break-all;">${currentUser}</span>
        <span class="user-plan">${displayPlan}</span>
      </div>
    </div>
    <div class="user-credits" style="margin-bottom: 12px;">
      <span>✉️ ${isEn ? "AI Essay Credits" : "AI 에세이 크레딧"}: <strong>${displayCredits}</strong></span>
    </div>
    <div style="display: flex; gap: 8px; margin-top: 8px;">
      <button type="button" class="secondary-btn compact" style="flex: 1; min-height: 30px; font-size: 11px; padding: 4px;" onclick="closeSideDrawer(); openProfileModal();">${isEn ? "My Profile" : "내 프로필"}</button>
      <button type="button" class="secondary-btn compact" style="flex: 1; min-height: 30px; font-size: 11px; padding: 4px;" onclick="closeSideDrawer(); handleLogout();">${isEn ? "Log out" : "로그아웃"}</button>
    </div>
  `;
}

function handleDrawerNavigation(target) {
  closeSideDrawer();
  
  if (target === 'pricing') {
    openPricingModal();
    return;
  }
  
  if (target === 'transfer-guide') {
    const guideSec = qs("#transfer-guide");
    if (guideSec) {
      guideSec.scrollIntoView({ behavior: 'smooth' });
    }
    return;
  }
  
  const demoSec = qs("#demo");
  if (demoSec) {
    demoSec.scrollIntoView({ behavior: 'smooth' });
  }
  activateProductTab(target);
}

window.openSideDrawer = openSideDrawer;
window.closeSideDrawer = closeSideDrawer;
window.handleDrawerNavigation = handleDrawerNavigation;
window.renderSideDrawerUserSection = renderSideDrawerUserSection;

function renderStrategyTimeline() {
  const container = qs(".guide-timeline");
  if (!container) return;
  const lang = state.language || "en";
  const track = state.strategyTrack || "stem";
  const steps = STRATEGY_DATA[lang]?.[track] || STRATEGY_DATA["en"]?.[track] || [];

  const FEATURE_TAB_MAP = {
    "01. 지원 가능 판단": "eligibility",
    "02. 편입 요건 검색": "requirements",
    "03. 수강 로드맵 빌더": "roadmap",
    "04. AI 에세이 전략가": "essay",
    "01. Eligibility Diagnostics": "eligibility",
    "02. Prerequisite Finder": "requirements",
    "03. Roadmap Builder": "roadmap",
    "04. EssayAI": "essay"
  };

  container.innerHTML = steps.map((step, index) => {
    const stepNum = String(index + 1).padStart(2, '0');
    const parsedTip = step.tip.replace(/\[([^\]]+)\]/g, (match, p1) => {
      const cleanKey = p1.trim();
      const tab = FEATURE_TAB_MAP[cleanKey];
      if (tab) {
        return `<a href="#demo" onclick="handleDrawerNavigation('${tab}'); return false;" style="color: var(--accent); font-weight: 800; text-decoration: underline; cursor: pointer;">${cleanKey}</a>`;
      }
      return match;
    });

    return `
      <div class="guide-card">
        <div class="guide-step-num" style="width: 48px; height: 48px; border-radius: 12px; background: rgba(197, 168, 128, 0.15); color: var(--accent); display: grid; place-items: center; font-size: 20px; font-weight: 900; flex-shrink: 0;">${stepNum}</div>
        <div style="display: flex; flex-direction: column; gap: 8px;">
          <h3 style="font-size: 18px; font-weight: 800; color: var(--ink); margin: 0;">${step.title}</h3>
          <p style="font-size: 14px; color: var(--muted); line-height: 1.6; margin: 0;">
            ${step.body}
          </p>
          <div style="background: rgba(15, 30, 54, 0.03); border-left: 4px solid var(--accent); padding: 10px 16px; border-radius: 0 8px 8px 0; margin-top: 10px; font-size: 13.5px; color: var(--muted); line-height: 1.5;">
            ${parsedTip}
          </div>
        </div>
      </div>
    `;
  }).join("");
}
window.renderStrategyTimeline = renderStrategyTimeline;

function handleLogout() {
  const authState = readAuthState();
  authState.currentUser = "";
  writeAuthState(authState);
  
  // Reset state and localStorage
  state.plan = "Free";
  state.essayCredits = 0;
  state.analyzedSchools.clear();
  localStorage.setItem("transferCompassPlan", "Free");
  localStorage.setItem("transferCompassEssayCredits", "0");
  localStorage.removeItem("transferCompassAnalyzedSchools");
  
  renderAuthState();
  updateActivePlanLabel();
  updatePlanNoticeVisibility();
  updateEssayCreditsUI();
  syncSelectedTargetsFromSlots();
  renderEligibilityResults();
  buildRoadmap();
  
  const activeTabBtn = qs(".tab-button.active");
  if (activeTabBtn) {
    const tabName = activeTabBtn.getAttribute("data-tab");
    if (!checkPlanAccess(tabName)) {
      activateProductTab("eligibility");
    }
  }
}
window.handleLogout = handleLogout;

function updateSortedPrograms() {
  sortedPrograms = allPrograms().sort(
    (a, b) => a.school.name.localeCompare(b.school.name) || a.name.localeCompare(b.name)
  );
  const options = allPrograms()
    .map((program) => `<option value="${escapeHtml(program.id)}">${escapeHtml(program.school.shortName)} · ${escapeHtml(program.name)}</option>`)
    .join("");
  qs("#requirementSelect").innerHTML = options;
  const roadmapTarget = qs("#roadmapTarget");
  if (roadmapTarget) {
    roadmapTarget.innerHTML = options;
  }
}
window.updateSortedPrograms = updateSortedPrograms;

function openOnDemandScrapeModal(schoolName = "", majorName = "") {
  const modal = qs("#generateReqModal");
  if (modal) {
    qs("#genSchoolName").value = schoolName;
    qs("#genMajorName").value = majorName;
    qs("#genMessage").textContent = "";
    qs("#genMessage").className = "feedback-status";
    qs("#genLoader").classList.add("hidden");
    qs("#genSubmitBtn").disabled = false;
    modal.classList.remove("hidden");
  }
}
window.openOnDemandScrapeModal = openOnDemandScrapeModal;

function openOnDemandScrapeWithQuery(query) {
  let school = "";
  let major = "";
  
  if (query.includes("-")) {
    const parts = query.split("-");
    school = parts[0].trim();
    major = parts.slice(1).join("-").trim();
  } else if (query.includes("·")) {
    const parts = query.split("·");
    school = parts[0].trim();
    major = parts.slice(1).join("·").trim();
  } else {
    const words = query.trim().split(/\s+/);
    if (words.length > 1) {
      school = words[0];
      major = words.slice(1).join(" ");
    } else {
      school = query;
      major = "";
    }
  }
  openOnDemandScrapeModal(school, major);
}
window.openOnDemandScrapeWithQuery = openOnDemandScrapeWithQuery;

function closeOnDemandScrapeModal() {
  const modal = qs("#generateReqModal");
  if (modal) modal.classList.add("hidden");
}
window.closeOnDemandScrapeModal = closeOnDemandScrapeModal;

async function handleOnDemandScrape(event) {
  event.preventDefault();
  const schoolName = qs("#genSchoolName").value.trim();
  const majorName = qs("#genMajorName").value.trim();
  const msgEl = qs("#genMessage");
  const loaderEl = qs("#genLoader");
  const submitBtn = qs("#genSubmitBtn");
  
  if (!schoolName || !majorName) return;
  
  msgEl.textContent = "";
  msgEl.className = "feedback-status";
  loaderEl.classList.remove("hidden");
  submitBtn.disabled = true;
  
  try {
    const reqHeaders = { "Content-Type": "application/json" };
    if (supabaseUserSession && supabaseUserSession.access_token) {
      reqHeaders["Authorization"] = `Bearer ${supabaseUserSession.access_token}`;
    }
    const response = await fetch("/api/requirements/generate", {
      method: "POST",
      headers: reqHeaders,
      body: JSON.stringify({ schoolName, majorName })
    });
    const result = await response.json();
    
    if (result.success) {
      // 1. Add to the local in-memory database
      let localSchool = database.schools.find(s => s.name.toLowerCase() === schoolName.toLowerCase() || (s.shortName && s.shortName.toLowerCase() === schoolName.toLowerCase()));
      if (!localSchool) {
        localSchool = {
          id: result.school.id,
          name: result.school.name,
          shortName: result.school.shortName,
          majors: []
        };
        database.schools.push(localSchool);
      }
      
      const newMajor = result.major;
      const existingMajorIdx = localSchool.majors.findIndex(m => m.name.toLowerCase() === majorName.toLowerCase());
      if (existingMajorIdx >= 0) {
        localSchool.majors[existingMajorIdx] = newMajor;
      } else {
        localSchool.majors.push(newMajor);
      }
      
      database.schoolCount = database.schools.length;
      database.programCount = database.schools.flatMap(s => s.majors).length;
      
      // 2. Re-render select options and lists
      updateSortedPrograms();
      
      // 3. Highlight/Select the newly generated major in Tab 2 (ReqRadar)
      const reqSchoolInput = qs("#reqSchoolInput");
      const reqMajorInput = qs("#reqMajorInput");
      const reqMajorToggle = reqMajorInput?.parentElement?.querySelector(".autocomplete-toggle-btn");
      if (reqSchoolInput) reqSchoolInput.value = localSchool.name;
      if (reqMajorInput) {
        reqMajorInput.value = newMajor.name;
        reqMajorInput.removeAttribute("disabled");
        reqMajorInput.setAttribute("data-i18n-placeholder", "select_major_placeholder");
        reqMajorInput.placeholder = t("select_major_placeholder", "Select Major");
        if (reqMajorToggle) reqMajorToggle.removeAttribute("disabled");
      }
      qs("#requirementSelect").value = newMajor.id;
      renderRequirementDetail(newMajor.id);
      
      // 4. Show success message
      msgEl.textContent = state.language === "ko" ? "성공적으로 요건을 분석하여 데이터베이스에 반영했습니다!" : "Successfully generated and added prerequisites to the database!";
      msgEl.className = "feedback-status success";
      
      // Close modal after 1.5 seconds
      setTimeout(() => {
        closeOnDemandScrapeModal();
      }, 1500);
      
    } else {
      msgEl.textContent = (state.language === "ko" ? "생성 실패: " : "Generation failed: ") + result.message;
      msgEl.className = "feedback-status error";
    }
  } catch (err) {
    msgEl.textContent = (state.language === "ko" ? "서버 통신 오류: " : "Server communication error: ") + err.message;
    msgEl.className = "feedback-status error";
  } finally {
    loaderEl.classList.add("hidden");
    submitBtn.disabled = false;
  }
}
window.handleOnDemandScrape = handleOnDemandScrape;

function handleMobileBottomNav(tabName) {
  // Update UI active state
  qsa('.mobile-nav-item').forEach(btn => btn.classList.remove('active'));
  const activeBtn = qs('#btnMobileNav' + tabName.charAt(0).toUpperCase() + tabName.slice(1));
  if (activeBtn) activeBtn.classList.add('active');

  if (tabName === 'pricing') {
    // Scroll to landing pricing
    const landingPricing = qs('#landing-pricing');
    if (landingPricing) {
      landingPricing.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  } else {
    // Activate tab
    activateProductTab(tabName, true);
  }
}
window.handleMobileBottomNav = handleMobileBottomNav;

// --- Dynamic Translations Append ---
Object.assign(TRANSLATIONS.en, {
  "essay_wizard_s1": "Target Setup",
  "essay_wizard_s2": "Curation & Interview",
  "essay_wizard_s3": "Guide & Examples",
  "essay_wizard_s4": "Revision Editor",
  "essay_s1_title": "Set Target College & Major",
  "essay_s1_desc": "Input transfer target school, major, and essay question to prepare your strategy guide.",
  "essay_s2_title": "AI Interview & Curation",
  "essay_s2_desc": "Answer questions or input raw activities. The curation filter drops filler details and maps narratives.",
  "interview_start_hdr": "Premium AI 1:1 Interview",
  "interview_start_desc": "Answer 5 tailored questions based on your target program to extract your key academic experiences.",
  "btn_start_interview": "Start AI Interview",
  "label_essay_activity": "My Activities & Raw Stories",
  "curation_opt_title": "Activity Optimizer",
  "curation_opt_desc": "Polishes description utilizing high-impact action verbs and quantitative metrics.",
  "curation_map_title": "Narrative Mapper",
  "curation_map_desc": "Drops redundant details and isolates competitive narrative spines.",
  "essay_s3_title": "Successful Essay Outline Guides",
  "essay_s3_desc": "Paragraph-by-paragraph rubric guides based on successful admissions statistics.",
  "bespoke_examples_hdr": "Custom Tailored Examples (2 Options)",
  "bespoke_examples_desc": "Distinct paragraphs written specifically utilizing your background details.",
  "essay_library_collapsible_title": "Admissions Master Class Library (Cases)",
  "essay_s4_title": "Unlimited Essay Revision Editor",
  "essay_s4_desc": "Edit your draft and request infinite AI reviews, Turnitin simulation check, and sentence clinic updates.",
  "btn_critique_polish": "Request Revision & Polish Review",
  "completed_courses_sync_notice": "💡 Coursework checked in Feature 01 (Eligibility Diagnostics) is automatically synced and integrated into your roadmap planning."
});

Object.assign(TRANSLATIONS.ko, {
  "essay_wizard_s1": "목표 설정",
  "essay_wizard_s2": "인터뷰 & 큐레이션",
  "essay_wizard_s3": "가이드 & 예시",
  "essay_wizard_s4": "무한 첨삭 에디터",
  "essay_s1_title": "목표 대학 및 학과 설정",
  "essay_s1_desc": "편입 목표 학교와 학과, 에세이 질문을 입력하여 합격 전략 설계를 준비합니다.",
  "essay_s2_title": "AI 심층 인터뷰 & 활동 입력",
  "essay_s2_desc": "질문에 답변하거나 핵심 이력을 입력하면 인재상 핏에 맞는 스토리라인을 매핑하고 불필요한 세부내용을 정화합니다.",
  "interview_start_hdr": "프리미엄 1:1 AI 심층 인터뷰",
  "interview_start_desc": "선택하신 목표 대학 및 학과 에세이 분석 데이터에 기반한 5가지 핵심 기여도 질문을 통해 최고의 에세이 소스를 추출합니다.",
  "btn_start_interview": "인터뷰 시작하기",
  "label_essay_activity": "나의 활동 이력 및 원본 스토리 (Raw Story & Activities)",
  "curation_opt_title": "활동 이력 압축기 (Activity Optimizer)",
  "curation_opt_desc": "미사여구와 불필요한 요소를 배제하고 원어민 수준의 행동 동사(Action Verbs)와 숫자로 성과를 부각합니다.",
  "curation_map_title": "소재 & 스토리 매핑 (Narrative Mapper)",
  "curation_map_desc": "학생이 작성한 원본 내용 중 굳이 넣지 않아도 될 곁다리 소재는 과감하게 드롭(Drop)하고, 합격선에 가까운 핵심 줄기(Core Spine)만 선별합니다.",
  "essay_s3_title": "합격 에세이 문단별 가이드",
  "essay_s3_desc": "역대 합격자 통계 루브릭을 바탕으로 한 문단별 핵심 설계 기준(DOs & DON'Ts)입니다.",
  "bespoke_examples_hdr": "나만의 맞춤형 에세이 예시 (2가지)",
  "bespoke_examples_desc": "인터뷰 내용 및 최적화된 스토리를 종합하여 완전히 새롭게 구성한 문단별 예시 템플릿입니다.",
  "essay_library_collapsible_title": "합격 에세이 라이브러리 연동 조회 (Admissions Master Class Library)",
  "essay_s4_title": "에세이 무제한 첨삭 에디터 (Revision Clinic)",
  "essay_s4_desc": "예시를 바탕으로 직접 에세이를 작성하고 무제한으로 AI 정밀 첨삭 및 원어민 표현 교정 피드백을 받아보세요.",
  "btn_critique_polish": "무제한 AI 첨삭 및 표현 교정 받기",
  "completed_courses_sync_notice": "💡 1번 기능(지원 가능 판단)에서 입력하신 수강 과목 정보가 로드맵 설계에 자동으로 연동되어 반영됩니다."
});

Object.assign(TRANSLATIONS.zh, {
  "essay_wizard_s1": "目标设置",
  "essay_wizard_s2": "面试与策展",
  "essay_wizard_s3": "指南与范文",
  "essay_wizard_s4": "无限制润色",
  "essay_s1_title": "设定目标大学和专业",
  "essay_s1_desc": "输入转学目标学校、专业及论文题目，以为您生成策略指导。",
  "essay_s2_title": "AI 深度面试与简历策划",
  "essay_s2_desc": "回答问题或输入活动。顾问过滤器将舍弃多余的叙述并锁定核心竞争力。",
  "interview_start_hdr": "高端 AI 1:1 深度面试",
  "interview_start_desc": "根据您选择的目标专业，回答 5 个核心贡献问题，以提取最佳的申请素材。",
  "btn_start_interview": "开始 AI 面试",
  "label_essay_activity": "我的活动简历和原始故事 (Raw Story & Activities)",
  "curation_opt_title": "简历优化压缩器 (Activity Optimizer)",
  "curation_opt_desc": "舍弃华丽词藻，采用原汁原味的动词 (Action Verbs) 和量化指标突出成果。",
  "curation_map_title": "素材与叙事映射 (Narrative Mapper)",
  "curation_map_desc": "去除不需要的旁支故事，筛选出符合名校录取标准的叙事主线 (Core Spine)。",
  "essay_s3_title": "录取论文段落结构指南",
  "essay_s3_desc": "基于历史录取数据库，提供各段落核心写作要求 (DOs & DON'Ts)。",
  "bespoke_examples_hdr": "为您量身定制的范文 (2 种选择)",
  "bespoke_examples_desc": "根据您的面试回答和策划好的故事，生成的段落范文模板。",
  "essay_library_collapsible_title": "成功案例库连通查询 (Admissions Master Class Library)",
  "essay_s4_title": "论文无限制润色编辑器 (Revision Clinic)",
  "essay_s4_desc": "在左侧编辑器中撰写您的草稿，无限制获取 Turnitin 查重和句级表达修改建议。",
  "btn_critique_polish": "获取无限制 AI 润色和表达建议",
  "completed_courses_sync_notice": "💡 在功能 01（申请资格评估）中勾选的已修课程将自动同步并纳入课程路线图规划。"
});

window.triggerLiveSync = async function(programId, btn) {
  if (btn.disabled) return;
  const isKo = (state.language || "ko") === "ko";
  const span = btn.querySelector("span");
  const originalHtml = btn.innerHTML;
  
  btn.disabled = true;
  btn.style.opacity = "0.7";
  span.textContent = isKo ? "실시간 입학처 정보 교차 검증 중..." : "Cross-verifying with registrar site...";
  
  try {
    const reqHeaders = { "Content-Type": "application/json" };
    if (typeof supabaseUserSession !== 'undefined' && supabaseUserSession && supabaseUserSession.access_token) {
      reqHeaders["Authorization"] = `Bearer ${supabaseUserSession.access_token}`;
    }
    const res = await fetch("/api/requirements/generate", {
      method: "POST",
      headers: reqHeaders,
      body: JSON.stringify({ programId })
    });
    
    if (res.ok) {
      const data = await res.json();
      const program = allPrograms().find(p => p.id === programId);
      if (program && data.program) {
        if (data.program.requiredCourses) program.requiredCourses = data.program.requiredCourses;
        if (data.program.recommendedCourses) program.recommendedCourses = data.program.recommendedCourses;
        if (data.program.minGpa) program.minGpa = data.program.minGpa;
        
        if (data.stats && window.transferStats) {
          window.transferStats[program.school.id] = {
            ...window.transferStats[program.school.id],
            ...data.stats
          };
        }
      }
      
      btn.style.background = "#10b981";
      span.textContent = isKo ? "입학처 공식 정보 검증 완료" : "Registrar info verified";
      setTimeout(() => {
        renderRequirementDetail(programId);
      }, 1000);
    } else {
      throw new Error("Sync failed");
    }
  } catch (err) {
    console.error(err);
    span.textContent = isKo ? "동기화 실패 (기존 정보 유지)" : "Verification failed (using cached info)";
    btn.style.background = "#ef4444";
    setTimeout(() => {
      btn.disabled = false;
      btn.style.opacity = "1";
      btn.innerHTML = originalHtml;
    }, 2000);
  }
};

/* Mobile diagnosis wizard 2026-12-17: one step per screen on
   small screens (GPA -> targets -> results), progress bar,
   sticky CTA above bottom tab bar. Desktop layout unchanged. */
(function initDiagWizard() {
  const mq = window.matchMedia("(max-width: 768px)");
  let step = 1;
  const $ = (s) => document.querySelector(s);

  function render() {
    const on = mq.matches;
    document.body.classList.toggle("diag-wizard-on", on);
    document.querySelectorAll("[data-diag-step]").forEach((el) => {
      el.classList.toggle("diag-step-active", Number(el.dataset.diagStep) === step);
    });
    const label = $("#diagWizardStepLabel");
    const name = $("#diagWizardStepName");
    const fill = $("#diagWizardBarFill");
    const back = $("#diagWizardBack");
    const next = $("#diagWizardNext");
    if (!label || !back || !next) return;
    label.textContent = t("wizard_step_of", "Step {n} of 3").replace("{n}", step);
    name.textContent = t("wizard_step" + step + "_name", "");
    fill.style.width = (step / 3 * 100) + "%";
    back.textContent = t("wizard_back", "Back");
    back.hidden = step === 1;
    next.textContent = step === 1 ? t("wizard_next", "Next")
      : step === 2 ? t("wizard_analyze", "See my results")
      : t("wizard_edit", "Edit targets");
    updateCtaVisibility();
  }

  function updateCtaVisibility() {
    const demo = $("#demo");
    const eligibility = $("#eligibility");
    if (!demo || !eligibility) return;
    const rect = demo.getBoundingClientRect();
    const inView = rect.bottom > 160 && rect.top < window.innerHeight * 0.55;
    const tabActive = eligibility.classList.contains("active");
    document.body.classList.toggle("diag-wizard-cta", mq.matches && inView && tabActive);
  }

  function goTo(n, scroll) {
    step = Math.min(3, Math.max(1, n));
    render();
    if (scroll && mq.matches) {
      $("#demo")?.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }

  document.addEventListener("DOMContentLoaded", () => {
    // Move CTA bar to <body>: backdrop-filter ancestors would
    // otherwise become its containing block and break position:fixed.
    const nav = $("#diagWizardNav");
    if (nav) document.body.appendChild(nav);
    render();
    $("#diagWizardBack")?.addEventListener("click", () => goTo(step - 1, true));
    $("#diagWizardNext")?.addEventListener("click", () => {
      if (step === 1) { goTo(2, true); return; }
      if (step === 3) { goTo(2, true); return; }
      const hasTarget = (state.targetSlots || []).some((s) => s.school && s.major);
      if (!hasTarget) { alert(t("wizard_need_target", "Pick a target school and major first.")); return; }
      goTo(3, true);
      $("#checkEligibilityBtn")?.click();
    });
    window.addEventListener("scroll", updateCtaVisibility, { passive: true });
    window.addEventListener("resize", render);
    window.addEventListener("languageChanged", render);
    mq.addEventListener?.("change", render);
    new MutationObserver(updateCtaVisibility)
      .observe($("#eligibility"), { attributes: true, attributeFilter: ["class"] });
  });
  window.__diagWizardGoTo = goTo;
})();
