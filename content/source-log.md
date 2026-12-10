# Source log

Every notice already reported from the official portals, so the next check only
reports what's new. Follow the content drafting rules in `AGENTS.md`.

How to use it:

- Before reporting a notice, look for it here (by advertisement number or title).
  If it's listed, report it again only if something changed (a new date,
  corrigendum, result and so on), and add a new row for that change.
- "Date seen" is the day the notice was first read on the official site.
- "Status" says what happened next: `reported`, `drafted`, `published`, or
  `skipped` (with the reason).
- "Technical" is `yes` for notices with JE, AE, technician, ALP or other
  ITI / diploma / engineering posts (blank otherwise). Their drafts get the
  Technical label (the admin checkbox), so they show under Technical jobs as
  well as their category.
- A site that refuses scripts or blocks automated access (HTTP 403, CAPTCHA,
  bot wall, file download only) is not worked around: it goes in a "Not
  checked" row under Checks run, for the user to open if needed.

## Sources for technical posts

Watched for technical posts on top of the regular sources: RRB (JE, ALP and
Technician CENs on rrbapply.gov.in), SSC (Junior Engineer exam), UPSC
(Engineering Services, technical advertisements), BPSC (Assistant Engineer),
BTSC (JE and technical cadre posts) and Join Indian Navy (10+2 B.Tech entry).

Added 2026-12-09. Each site's robots.txt was checked; the exact careers page is
confirmed on the first full check.

| Body | Site | Typical posts | Note |
| --- | --- | --- | --- |
| ISRO | isro.gov.in | Scientist/Engineer 'SC', Technician-B, Technical Assistant | |
| DRDO | drdo.gov.in (CEPTAM notices) | Technician-A, Senior Technical Assistant-B | |
| DRDO RAC | rac.gov.in | Scientist 'B' | Not checked: refused an automated request (HTTP 403); user opens it if needed |
| BARC | barc.gov.in | Stipendiary Trainee, Technical Officer | |
| NPCIL | npcil.nic.in | Executive Trainee, Stipendiary Trainee (diploma / ITI) | |
| NTPC | ntpc.co.in | Engineering Executive Trainee, diploma trainees | Not checked: refused an automated request (HTTP 403); user opens it if needed |
| BHEL | careers.bhel.in | Engineer / Supervisor Trainee, artisans | |
| POWERGRID | powergrid.in | Executive / Diploma Trainee | |
| ONGC | ongcindia.com | Graduate Trainee (GATE), apprentices | |
| IOCL | iocl.com | Engineers / Officers (GATE), Junior Engineering Assistant | |
| GAIL | gailonline.com | Executive Trainee (GATE), non-executive technical posts | |
| BEL | bel-india.in | Probationary / Trainee Engineer, Technician 'C' | |
| HAL | hal-india.co.in | Design / Management Trainee, Diploma Technician | |
| SAIL | sail.co.in | Management Trainee (Technical), Operator-cum-Technician | |
| Coal India | coalindia.in | Management Trainee (GATE disciplines) | |
| NHPC | nhpcindia.com | Trainee Engineer, Junior Engineer | |
| Bihar power utility | bsphcl.co.in | Junior Electrical Engineer, Technician Grade III | |

Not added: apprenticeship portals (a different opportunity type).

## Checks run

| Date | Sites | Result |
| --- | --- | --- |
| 2026-11-27 | ssc.gov.in, upsc.gov.in, rrbapply.gov.in, ibps.in, sbi.bank.in (sbi.co.in redirects there), opportunities.rbi.org.in, joinindiannavy.gov.in, bpsc.bihar.gov.in, bssc.bihar.gov.in, csbc-bih.bihar.gov.in (csbc.bihar.gov.in links there), bpssc.bihar.gov.in, btsc.bihar.gov.in | 9 new recruitments reported, no updates to the 6 published listings |
| 2026-11-27 | Not checked: joinindianarmy.nic.in (CAPTCHA before any page), agnipathvayu.cdac.in (HTTP 503), employmentnews.gov.in (connection timed out), rrbcdg.gov.in and rrbpatna.gov.in (TLS certificate not trusted), indianrailways.gov.in RRB page (HTTP 403) | Try again next check |
| 2026-12-01 | Same sites as 2026-11-27; CSBC read on the old site csbc.bihar.gov.in | 7 new items reported, updates to 2 of the 9 published listings |
| 2026-12-01 | sidbi.in (added to the sources): careers page read; the detailed advertisement is under /head/, which sidbi.in's robots.txt disallows for all crawlers, so it was not opened | SIDBI Officers skipped until the user supplies the PDF |
| 2026-12-01 | Drafted: upsc-advt-14-2026 (2 posts, 8), sbi-sco-rajbhasha-adhikari-2026-27-32 (21), bpsc-ageqd-advt-22-2026 (6), bpsc-associate-professor-advt-23-25-2026 (3 posts, 12); all re-read from the server and matched | CSE e-Summon and Agriculture syllabus events wait for the event-link release |
| 2026-12-05 | Same sites as 2026-12-01 (CSBC on its new site again) | 4 new items reported; no updates to the 13 published listings; SBI SCO/28 extended again |
| 2026-12-05 | Not checked: joinindianarmy.nic.in (CAPTCHA), agnipathvayu.cdac.in (DNS lookup failed), employmentnews.gov.in ("inaccessible at this time"), rrbpatna.gov.in (TLS certificate not trusted) | Try again next check |
| 2026-12-05 | Drafted: upsc-nda-na-1-2027 (6 posts, 394), upsc-cds-1-2027 (5 posts, 451), rbi-grade-a-general-py-2026 (1 post, 40); RBI read from its HTML advertisement page (rbidocs.rbi.org.in serves a bot check to scripts, not bypassed); all re-read from the server and matched | PSB lateral recruitment skipped |
| 2026-12-05 | Added "Reserve Bank of India" (slug rbi, https://rbi.org.in/) to the production organisations and to supabase/seed-reference.sql; set it on rbi-grade-a-general-py-2026 and added the 18.01.2027 online exam event | Re-read from the server and matched |
| 2026-12-01 | Released the event-link change (release 8003c83, deploy 6b0f0080). Added to upsc-cse-2026: Admit card event, 01.12.2026, official, linked to the e-Summon notice; to bpsc-agriculture-advt-17-21-2026: Notice event, 27.11.2026, official, linked to the General Hindi & GK syllabus | Both re-read from the server and checked on the live pages |
| 2026-12-01 | Not checked: joinindianarmy.nic.in (CAPTCHA), agnipathvayu.cdac.in (HTTP 503 again), employmentnews.gov.in (timed out again), rrbpatna.gov.in (TLS certificate not trusted), csbc-bih.bihar.gov.in (TLS certificate not trusted this time; the old CSBC site's latest notice is 17.10.2026 and may lag) | Try again next check |
| 2026-12-08 | Same sites as 2026-12-05 (CSBC on its new site) | 2 new BPSC advertisements reported (26/2026, 27/2026); 1 update to the 16 published listings (bpsc-71st-cce) |
| 2026-12-08 | Not checked: joinindianarmy.nic.in (CAPTCHA), agnipathvayu.cdac.in (page failed to load), employmentnews.gov.in (TLS certificate expired or not yet valid), rrbcdg.gov.in and rrbpatna.gov.in (TLS certificate not trusted), RBI "Class I (Officers) Annual Recruitment Calendar 2027" PDF on opportunities.rbi.org.in (served as a file download, not opened) | Try again next check; the RBI calendar needs the user to open the PDF |
| 2026-12-08 | Drafted: bpsc-district-art-culture-officer-advt-26-2026 (1 post, 4) and bpsc-exploration-excavation-officer-advt-27-2026 (1 post, 2), both read from all 8 scanned advertisement pages; added the disability-test and medical-board events to bpsc-71st-cce; all re-read from the server and matched, and both events checked on the live page | Drafts await the user's check against the PDFs |
| 2026-12-08 | bpsc-71st-cce: the single disability-test event was replaced by separate begin (10.12.2026) and end (23.12.2026) events; bpsc-district-art-culture-officer-advt-26-2026: syllabus Notice event added. Advt 27's 01.08.1979 age date kept as printed | Re-read from the server and matched; checked on the live 71st CCE page |
| 2026-12-09 | robots.txt of the new technical sources: isro.gov.in, drdo.gov.in, barc.gov.in, npcil.nic.in, careers.bhel.in, powergrid.in, ongcindia.com, iocl.com, gailonline.com, bel-india.in, hal-india.co.in, sail.co.in, coalindia.in, nhpcindia.com, bsphcl.co.in | All reachable; none disallows the whole site. No careers page read yet: the first full check of these is the next portal check |
| 2026-12-09 | Not checked: rac.gov.in (DRDO RAC) and ntpc.co.in (both refused an automated request with HTTP 403) | Not worked around; open them yourself if needed |
| 2026-12-10 | Released the Technical label (release 1d18b63): admin "Technical" checkbox, /opportunities?field=technical filter, homepage "Technical jobs" tile; migration 0004 applied on production first | bpsc-agriculture-advt-17-21-2026 labelled Technical (re-read from the server); none of the other 17 published listings has JE, AE, technician, ALP or ITI / diploma / engineering posts |

## New recruitments reported

| Title | Organisation | Vacancies | Apply window | Official source | Notice date | Date seen | Status | Technical |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Assistant Education Development Officer, Advt. No. 16/2026 (replaces Advt. No. 87/2025 of 22.08.2025) | BPSC (Education Dept., Bihar) | 935 (notice p1) | 01.12.2026 to 31.12.2026; fee by 30.12.2026 (notice p1) | [Important notice](https://bpsc.bihar.gov.in/wp-content/uploads/BPSC_content/Notices/Important-Notice_BPSC-20261126-zjoft8.pdf), [advertisement](https://bpsc.bihar.gov.in/wp-content/uploads/BPSC_content/Notices/AEDO-Advt-No.-16-2026_BPSC-20261126-d39c5b.pdf) | 26.11.2026 | 2026-11-27 | drafted 2026-11-27 (slug bpsc-aedo-advt-16-2026, status upcoming) | |
| Agriculture Dept. posts, Advt. Nos. 17/2026 to 21/2026: Asst. Director (Agri. Engineering) 50, Asst. Director (Statistics) 36, Asst. Controller (Weights & Measures) 26, Asst. Director (Chemistry) 21, Asst. Director (Plant Protection) 14 | BPSC (Agriculture Dept., Bihar) | 147 (notice p1; the notice gives only the five post-wise figures, the total is their sum) | 15.12.2026 to 12.01.2027; fee by 11.01.2027 (notice p1) | [Important notice](https://bpsc.bihar.gov.in/wp-content/uploads/BPSC_content/Notices/Important-Notice_BPSC-20261126-8n7etp.pdf), [advertisement](https://bpsc.bihar.gov.in/wp-content/uploads/BPSC_content/Notices/Agriculture-Advt-No.-17-to-21-2026_BPSC-20261126-mj9cbs.pdf) | 26.11.2026 | 2026-11-27 | drafted 2026-11-27 (slug bpsc-agriculture-advt-17-21-2026, 5 posts, status upcoming) | yes |
| National Defence Academy and Naval Academy Examination (I), 2027 | UPSC | Not yet notified | Notification 02.12.2026, last date 22.12.2026 (tentative, Annual Calendar 2027 as on 20.05.2026, p1) | [Examination calendar](https://upsc.gov.in/examination-calendar/) | 20.05.2026 (calendar) | 2026-11-27 | reported (opening soon); draft after the notification of 02.12.2026 | |
| Combined Defence Services Examination (I), 2027 | UPSC | Not yet notified | Notification 02.12.2026, last date 22.12.2026 (tentative, Annual Calendar 2027, p1) | [Examination calendar](https://upsc.gov.in/examination-calendar/) | 20.05.2026 (calendar) | 2026-11-27 | reported (opening soon); draft after the notification of 02.12.2026 | |
| Specialist Cadre Officers (Chief Manager, Manager and Deputy Manager, Data Scientist), CRPD/SCO/2026-27/31 | SBI | 20 (p3) | 20.11.2026 to 10.12.2026 (p2) | [Advertisement](https://sbi.bank.in/documents/77530/57941334/20112026_Final_ADV_CRPD_SCO_2026-27_31.pdf/30ed8874-9669-c1eb-17bd-e8e4dfe534bb?t=1795161793708), [current openings](https://sbi.bank.in/web/careers/current-openings) | 20.11.2026 | 2026-11-27 | drafted 2026-11-27 (slug sbi-sco-data-scientist-2026-27-31, 3 posts, status open) | |
| Manager (Security) / Deputy Manager (Security), CRPD/SCO/2026-27/28 (ex-Army/Navy/Air Force and para-military officers) | SBI | 60 (p2) | 04.11.2026 to 25.11.2026 (p2), extended to 02.12.2026 per SBI's current-openings page | [Advertisement](https://sbi.bank.in/documents/77530/57941334/03112026_1_ADV_Security+Officer.pdf/69e017fe-5e1c-6312-c285-8855f9882102?t=1793713497818), [current openings](https://sbi.bank.in/web/careers/current-openings) | 03.11.2026 | 2026-11-27 | reported; not drafted (closes 02.12.2026) | |
| Assistant Manager – Engineer (Fire), CRPD/SCO/2026-27/29 | SBI | 17 (p2) | 04.11.2026 to 25.11.2026 (p2), extended to 02.12.2026 per SBI's current-openings page | [Advertisement](https://sbi.bank.in/documents/77530/57941334/04112026_FINAL+DRAFT+ADVERTISEMENT+CRPD-SCO_29_ENGINEER.pdf/4d1be5a0-727d-61b5-1ea4-85570f437345?t=1793788834905), [current openings](https://sbi.bank.in/web/careers/current-openings) | 04.11.2026 | 2026-11-27 | reported; not drafted (closes 02.12.2026) | yes |
| GM & Head – CSTRA (Cybersecurity & Tech Risk Assurance), fixed term, CRPD/SCO/2026-27/36 | SBI | 1 (p3) | 19.11.2026 to 03.12.2026 (p2) | [Advertisement](https://sbi.bank.in/documents/77530/57941334/19112026_Detailed+Adv.-SCO-36.pdf/c8a2a1f1-9ee6-cd83-bac8-bdff3d856374?t=1795068909785), [current openings](https://sbi.bank.in/web/careers/current-openings) | 19.11.2026 | 2026-11-27 | reported; not drafted (single senior post) | |
| Group 'B' & 'C' non-teaching posts, MANIT Bhopal (applications through IBPS) | MANIT Bhopal | Not read (MANIT's own site is not on the source list) | 13.11.2026 to 10.12.2026 (IBPS "Other ongoing recruitments" page) | [IBPS ongoing recruitments](https://www.ibps.in/index.php/recruitment/) | 13.11.2026 | 2026-11-27 | reported (needs MANIT's notification before drafting) | |
| Advertisement No. 14/2026: Specialist Grade-III (Microbiology or Bacteriology), MoHFW, 6; Specialist Grade-II (Junior Scale) Radio-diagnosis, NDMC, 2 | UPSC | 8 (p1, p4) | 28.11.2026 to 18.12.2026, 6 PM (p9, p17) | [Advertisement](https://www.upsc.gov.in/uploads/2026/11/AdvtNo-14-2026-Engl-271126.pdf), [advertisements page](https://www.upsc.gov.in/advertisements/) | 27.11.2026 | 2026-12-01 | reported | |
| Rajbhasha Adhikari (JMGS-I, regular), CRPD/SCO/2026-27/32 | SBI | 21 (SC 3, ST 1, OBC 5, EWS 2, UR 10; advert p3 = PDF p4) | 30.11.2026 to 20.12.2026 (advert p1 = PDF p2) | [Advertisement](https://sbi.bank.in/documents/77530/57941334/30112026_Detail_+ADV_CRPD_SCO_2026_27_32.pdf/d805baf5-13d7-3374-429c-f72596f259b1?t=1796019459598), [current openings](https://sbi.bank.in/web/careers/current-openings) | 30.11.2026 | 2026-12-01 | reported | |
| Assistant Government Examiner of Questioned Documents, Advt. No. 22/2026 | BPSC (Home (Police) Dept., Bihar) | 6 (notice p1) | 15.12.2026 to 14.01.2027; fee by 13.01.2027 (notice p1) | [Important notice](https://bpsc.bihar.gov.in/wp-content/uploads/BPSC_content/Notices/Important-Notice-222026-Assistant-Govt.-Sandigdha-lekhya-Parikshak_BPSC-20261127-bz1fj2.pdf), [advertisement](https://bpsc.bihar.gov.in/wp-content/uploads/BPSC_content/Notices/Advertisement-222026-Assistant-Govt.-Sandigdha-lekhya-Parikshak_BPSC-20261127-5vos9t.pdf) | 27.11.2026 | 2026-12-01 | reported | |
| Associate Professor, various subjects (Physics, Maths, Chemistry per the file name), Govt. Engineering Colleges, Advt. Nos. 23/2026 to 25/2026 | BPSC (Science, Technology & Technical Education Dept., Bihar) | 12 in total (notice p1; subject split not read) | 22.12.2026 to 22.01.2027; fee by 21.01.2027 (notice p1) | [Important notice](https://bpsc.bihar.gov.in/wp-content/uploads/BPSC_content/Notices/Important-Notice-23-252026-Associate-Professor-Phy-Math-Chem-in-EC_BPSC-20261127-km30y5.pdf), [advertisement](https://bpsc.bihar.gov.in/wp-content/uploads/BPSC_content/Notices/Advertisement-23-252026-Associate-Professor-Phy-Math-Chem-in-EC_BPSC-20261127-8o94lb.pdf) | 27.11.2026 | 2026-12-01 | reported | |
| Management Trainees and Managers, Advt. No. HRM/MT/2026-27/05 (applications through IBPS; listed as "IEB") | "IEB" (full name not given on the IBPS pages) | Not read (recruiting body's own site not on the source list) | 27.11.2026 to 11.12.2026 (IBPS registration page) | [IBPS ongoing recruitments](https://www.ibps.in/index.php/recruitment/), [registration page](https://ibpsreg.ibps.in/iebmtmnov26/) | 27.11.2026 | 2026-12-01 | reported (needs the recruiting body's notification before drafting) | |
| Recruitment of Officers (applications through IBPS) | SIDBI | Not read (SIDBI's own site not on the source list) | 21.11.2026 to 11.12.2026 (IBPS "Other ongoing recruitments" page) | [IBPS ongoing recruitments](https://www.ibps.in/index.php/recruitment/) | 21.11.2026 | 2026-12-01 | reported (needs SIDBI's notification before drafting) | |
| National Defence Academy and Naval Academy Examination (I), 2027, Examination Notice No. 3/2027 | UPSC | 394: 370 men, 24 women, across NDA (Army, Navy, Air Force) and the Naval Academy (p5) | 02.12.2026 to 22.12.2026, 6 PM; exam 11.04.2027 (p1) | [Notice](https://www.upsc.gov.in/uploads/2026/09/Notif-NDANA-I-27-Engl-02122027.pdf), [exam page](https://www.upsc.gov.in/active-examinations/national-defence-academy-and-naval-academy-examination-i-2027/) | 02.12.2026 | 2026-12-05 | drafted 2026-12-05 (slug upsc-nda-na-1-2027, 6 posts = 394, exam event 11.04.2027 official) | |
| Combined Defence Services Examination (I), 2027, Examination Notice No. 4/2027-CDS-I | UPSC | 451 (total p5) | 02.12.2026 to 22.12.2026, 6 PM; exam 11.04.2027 (p1) | [Notice](https://www.upsc.gov.in/uploads/2026/09/Notif-CDSE-I-27-Engl-02122027.pdf), [exam page](https://www.upsc.gov.in/active-examinations/combined-defence-services-examination-i-2027/) | 02.12.2026 | 2026-12-05 | drafted 2026-12-05 (slug upsc-cds-1-2027, 5 posts = 451, exam event 11.04.2027 official) | |
| Officers in Grade 'A' (DR) (General), CSG Cadre, Panel Year 2026 | RBI (Services Board) | 40 (UR 17, EWS 4, OBC 10, SC 6, ST 3) | 04.12.2026 to 24.12.2026, 6 PM | [Notice page](https://opportunities.rbi.org.in/Scripts/bs_viewcontent.aspx?Id=5241), [PDF](https://rbidocs.rbi.org.in/rdocs/Content/PDFs/DARODR04122026A37D848FD2444868BB31132061902C99.PDF) | 04.12.2026 | 2026-12-05 | drafted 2026-12-05 (slug rbi-grade-a-general-py-2026, 1 post = 40; organisation Reserve Bank of India, added to production the same day; exam event 18.01.2027 official, the one online exam date in sec. 2, no Phase I/II dates given) | |
| Lateral Recruitment of Specialist Officers in MMGS II, MMGS III and SMGS IV (applications through IBPS; listed as "PSB") | "PSB" (bank(s) not named on the IBPS pages) | Not read | 01.12.2026 to 15.12.2026 (IBPS registration page) | [IBPS ongoing recruitments](https://www.ibps.in/index.php/recruitment/), [registration page](https://ibpsreg.ibps.in/psbltoct26/) | 01.12.2026 | 2026-12-05 | skipped until the recruiting bank's own notification names it | |
| SBI Manager (Security) / Deputy Manager (Security), CRPD/SCO/2026-27/28 | SBI | 60 | Extended again, now to 12.12.2026 (SBI current-openings page) | [current openings](https://sbi.bank.in/web/careers/current-openings) | — | 2026-12-05 | reported (change: was closing 02.12.2026) | |
| Part-time Bank's Medical Consultant, contract: Aizawl (closes 08.12.2026, 5:15 PM) and Ahmedabad (closes 30.12.2026) | RBI | Not read | See closing dates | [Vacancies](https://opportunities.rbi.org.in/Scripts/Vacancies.aspx) | 01.12.2026 and 30.11.2026 | 2026-12-01 | reported (small local part-time contracts) | |
| District Art and Culture Officer (Bihar Art and Culture Service), Advt. No. 26/2026 | BPSC (Art & Culture Dept., Bihar) | 4 (notice p1; category split not read) | 23.12.2026 to 22.01.2027; fee 23.12.2026 to 21.01.2027 (notice p1) | [Important notice](https://bpsc.bihar.gov.in/wp-content/uploads/BPSC_content/Notices/Important-Notice-262026-District-Art-Culture-Officer-Art-Culture-Dept_BPSC-20261207-h4xzt0.pdf), [advertisement](https://bpsc.bihar.gov.in/wp-content/uploads/BPSC_content/Notices/Advertisement-262026-District-Art-Culture-Officer-Art-Culture-Dept_BPSC-20261207-t6ar0e.pdf), [syllabus](https://bpsc.bihar.gov.in/wp-content/uploads/BPSC_content/Notices/Syllabus-262026-District-Art-Culture-Officer-Art-Culture-Dept_BPSC-20261207-op87fy.pdf) | 07.12.2026 | 2026-12-08 | drafted 2026-12-08 (slug bpsc-district-art-culture-officer-advt-26-2026, 1 post = 4, fee-deadline event 21.01.2027 official; syllabus added as an official Notice event dated 07.12.2026, linked to the 4-page syllabus) | |
| Exploration & Excavation Officer / Assistant Director (Conservation) / Conservation Officer (Bihar Archaeological Service), Advt. No. 27/2026 | BPSC (Art & Culture Dept., Bihar) | 2: UR 1, BC 1 (notice p1) | 23.12.2026 to 22.01.2027; fee 23.12.2026 to 21.01.2027 (notice p1) | [Important notice](https://bpsc.bihar.gov.in/wp-content/uploads/BPSC_content/Notices/Important-Notice-272026-Exploration-Excavation-Officer-Art-Culture-Dept_BPSC-20261207-k1n7fl.pdf), [advertisement](https://bpsc.bihar.gov.in/wp-content/uploads/BPSC_content/Notices/Advertisement-272026-Exploration-Excavation-Officer-Art-Culture-Dept_BPSC-20261207-1oeckq.pdf) | 07.12.2026 | 2026-12-08 | drafted 2026-12-08 (slug bpsc-exploration-excavation-officer-advt-27-2026, 1 post = 2; the three designations share one combined total, so one post; fee-deadline event 21.01.2027 official) | |

Further out, noted only: UPSC Civil Services (Preliminary) and IFS (Preliminary)
Examination 2027, notification 13.01.2027, last date 02.02.2027 (Annual Calendar
2027, p1).

## Updates to published listings

Latest official notice checked for each listing. Nothing newer than what each
listing already cites.

| Listing (slug) | Latest official notice seen | Date seen | Status |
| --- | --- | --- | --- |
| upsc-advt-13-2026 | Advt. No. 13/2026 (uploaded 13.11.2026) on upsc.gov.in/advertisements; corrigendum page empty | 2026-11-27 | no change |
| rrb-cen-09-2026-isolated-categories | rrbapply.gov.in lists only CEN 09/2026, closing 04.12.2026; no corrigendum shown | 2026-11-27 | no change |
| ssc-chsl-2026 | SSC notice of 23.11.2026 (exam city and admission certificate, Tier-I) | 2026-11-27 | no change |
| upsc-cse-2026 | Interview schedule of 17.11.2026 (latest document on the CSE Main 2026 page) | 2026-11-27 | no change |
| bpsc-71st-cce | Document verification programme of 18.11.2026 | 2026-11-27 | no change |
| bpsc-72nd-cce | Postponement notice of 12.10.2026; no new prelims date | 2026-11-27 | no change |
| upsc-cse-2026 | **e-Summon notice of 01.12.2026** (p1): date-wise Personality Test schedule and e-Summon letters uploaded; interviews still from 07.12.2026. [Notice](https://www.upsc.gov.in/uploads/2026/12/eSummon-CSM-26-Engl-011226.pdf) | 2026-12-01 | reported (update) |
| bpsc-agriculture-advt-17-21-2026 | **Syllabus for General Hindi and General Knowledge** added to the advertisement row on 27.11.2026. [Syllabus](https://bpsc.bihar.gov.in/wp-content/uploads/BPSC_content/Notices/Syllabus-Advt.-No.-17-212026-General-Hindi-General-Knowledge-1_BPSC-20261127-nhr3um.pdf) | 2026-12-01 | reported (update) |
| All 13 published listings | Nothing newer than what each listing cites. RRB CEN 09/2026 and UPSC Advt 13/2026 closed on 04.12.2026 as scheduled (rrbapply now shows no live advertisement; Advt 13 is off UPSC's active list); no corrigenda for UPSC Advt 14, SBI SCO/31 or SCO/32; nothing new on SSC CHSL or the six BPSC listings; CSE's latest is the 01.12.2026 e-Summon already added | 2026-12-05 | no change |
| upsc-advt-13-2026, rrb-cen-09-2026-isolated-categories, ssc-chsl-2026, bpsc-71st-cce, bpsc-72nd-cce, bpsc-aedo-advt-16-2026, sbi-sco-data-scientist-2026-27-31 | Nothing newer than what each listing cites (UPSC corrigendum page empty; rrbapply unchanged; SSC's last CHSL notice 23.11.2026; nothing new on BPSC for 71st, 72nd or AEDO; SBI shows no corrigendum for SCO/31) | 2026-12-01 | no change |
| bpsc-71st-cce | **Disability test notice of 07.12.2026** (p1): the 146 candidates with disabilities (43 DD, 42 VI, 61 OH) who passed the Main (Written) exam take a disability test at IGIMS, Patna, between 10.12.2026 and 23.12.2026 on their scheduled dates, then appear before the medical board on 24.12.2026 at 10 AM. [Notice](https://bpsc.bihar.gov.in/wp-content/uploads/BPSC_content/Notices/Important-Notice-Disability-Test-of-Disabled-VI-DD-OH-Candidates_BPSC-20261207-jb7oeg.pdf) | 2026-12-08 | added 2026-12-08: three official events linked to the notice, each labelled as only for the 146 PwD candidates: disability test begins 10.12.2026, disability test ends 23.12.2026 (matching the document-verification begin/end events), medical board 24.12.2026, 10 AM |
| The other 15 published listings | Nothing newer than what each listing cites. UPSC: no new PDFs on the NDA (I) 2027, CDS (I) 2027 or CSE 2026 pages (CSE's latest is still the 01.12.2026 e-Summon) and no corrigendum for Advt 14. SSC: last CHSL notice 23.11.2026. rrbapply: no live advertisement. SBI: no corrigendum for SCO/31 (closes 10.12.2026) or SCO/32. RBI: nothing after 04.12.2026 on the vacancies page. BPSC: nothing new for 72nd, AEDO, AGEQD, Agriculture or Associate Professor | 2026-12-08 | no change |
| bpsc-agriculture-advt-17-21-2026 | Technical label set: Asst. Director (Agricultural Engineering), 50 posts, needs a bachelor's in Agricultural Engineering; Asst. Controller (Weights & Measures), 26 posts, accepts a degree in Engineering or Technology. Only that field changed (31 fields compared before and after the save) | 2026-12-10 | Technical label added |

## Seen and skipped

| Title | Organisation | Reason | Date seen |
| --- | --- | --- | --- |
| Grade 'C' Stenographers LDCE 2026 (applications to 08.12.2026) | SSC | Departmental exam | 2026-11-27 |
| CISF AC(EXE) LDCE-2027 (applications to 15.12.2026) | UPSC | Departmental exam | 2026-11-27 |
| CBI (DSP) LDCE (notification 16.12.2026 per calendar) | UPSC | Departmental exam | 2026-11-27 |
| BPCL special recruitment drive for PwBDs (via IBPS) | BPCL | Closes 29.11.2026, within 3 days | 2026-11-27 |
| Part-time Medical Consultant, New Delhi (and other medical consultant posts) | RBI | Closed 23.11.2026 | 2026-11-27 |
| SBI CRPD/SCO/2026-27/26 and /27 | SBI | Closed 23.11.2026 | 2026-11-27 |
| School Teacher TRE 4.0, Advt. No. 15/2026 (33,320 posts) | BPSC | Applications closed 03.11.2026 (extension notice of 26.10.2026) | 2026-11-27 |
| Police Sub-Inspector (General Closed Cadre), Special Branch, Advt. No. 09/2026 (150 posts) | BPSSC | Applications closed 09.08.2026 | 2026-11-27 |
| Advts. 24/2026 to 30/2026 (Food Analyst, Scientific Assistant and others) | BTSC | All closed (last 24.10.2026) | 2026-11-27 |
| IBPS CRP PO/MT-XVI, CRP RRBs-XV | IBPS | Applications closed; later stages only | 2026-11-27 |
| BMC promotion for Senior Inspector (Licence) Qualified (via IBPS, to 16.12.2026) | BMC | Promotion, not open recruitment | 2026-12-01 |
| SBI CRPD/SCO/2026-27/28 and /29 (close 02.12.2026), /36 (closes 03.12.2026) | SBI | Closing within 3 days (already reported 2026-11-27) | 2026-12-01 |
| BSSC notices for Advts. 03/25, 07/25, 08/25 (exam dates, admit cards) | BSSC | Later stages of recruitments that closed earlier; none of ours | 2026-12-01 |
| SSC notices: Steno Grade C LDCE corrigendum, CAG SAS/RA/I/CPD exams, Annual Departmental Typing/Steno Skill Test | SSC | Departmental | 2026-12-05 |
| IBPS own recruitment (Server Administrator, Assistant, Programming Assistant): exam-centre selection link of 02.12.2026 | IBPS | Later stage; applications not open | 2026-12-05 |
| Assistant Environmental Scientist, Advt. No. 88/2025: document verification programme of 07.12.2026 | BPSC | Later stage of a recruitment that isn't ours | 2026-12-08 |
| Sub-Inspector exam Paper-II tentative answer key (04.12.2026) | SSC | Later stage of a recruitment that isn't ours | 2026-12-08 |
| IBPS own recruitment: exam-centre link entry dated 08.12.2026 | IBPS | Later stage; applications not open | 2026-12-08 |
| Join Indian Navy: joining letters for the Jan 2027 courses (10+2 B.Tech, SSC entries, CDSE and NCC); Agniveer 01/2027 batch final stage at Chilka, 02–13.01.2027 | Indian Navy | Later stages; no application window open (every News item is marked Closed) | 2026-12-08 |
| BPSSC notice for Advt. No. 05/2025 (Police Sub-Inspector), 05.11.2026 | BPSSC | Later stage of a recruitment that isn't ours | 2026-12-08 |
