# Skills Activation Guide

**How to start your Business Analysis & Product Ownership learning journey**

---

## 🚀 Quick Start (This Week)

### Step 1: Update Tracking Status
Your skills are currently marked as `"status": "todo"` in `skills-inventory.json`. As you start learning:

```json
{
  "status": "todo",        // Haven't started yet
  "status": "in_progress", // Currently learning
  "status": "completed"    // Certified or verified
}
```

**To activate a skill**, update its status from `todo` → `in_progress`:

```bash
# Edit skills-inventory.json and change:
"status": "todo"
# to:
"status": "in_progress"
```

### Step 2: Choose Your Starting Point
**Pick ONE domain to start with.** Recommended order:

1. **Business Analysis Fundamentals** (40–60 hrs first)
   - Fastest to initial competency
   - Foundation for everything else
   - Immediate project applicability

2. **Agile Delivery** (30–40 hrs parallel)
   - Run alongside BA fundamentals
   - Get team buy-in immediately
   - Easy to practice daily

3. **Product Ownership** (after BA basics)
   - Builds on requirements understanding
   - Natural progression

### Step 3: Enroll in First Course (2–3 hours)
Choose ONE starting certification:

**Option A: ECBA Path** (Business Analysis focus)
- **Enroll here:** https://www.iiba.org/ecba
- **Time:** 40–60 hours over 6–8 weeks
- **Cost:** ~$100–150
- **Alternative:** Coursera "Business Analysis" specialization (~$50)

**Option B: PSM I Path** (Agile Scrum focus)
- **Enroll here:** https://www.scrum.org/professional-scrum-master-i
- **Time:** 30–40 hours over 4–6 weeks
- **Cost:** ~$200 (course + exam)
- **Resource:** Free Scrum.org guide + Pluralsight course

**Choose based on your current role:**
- Current BA or requirements role → **ECBA first**
- Current or aspiring Scrum Master → **PSM I first**
- Product/planning role → **CSPO later, but start with backlog mgmt**

### Step 4: Complete Quick Wins (This Week)

**Time investment: 15–20 hours**

- [ ] **Interview template** (2 hrs)
  - Download: https://www.iiba.org/standards-and-certifications/
  - Create: First stakeholder interview guide
  - Practice: Conduct 1 structured interview

- [ ] **BRD template** (3 hrs)
  - Download: SKILLS.md resources section
  - Create: One-page business requirements for known project
  - Review: Get feedback from peer or manager

- [ ] **Process map** (3 hrs)
  - Tool: Draw.io (free at draw.io)
  - Create: Swimlane diagram of your current team workflow
  - Share: In Confluence for team feedback

- [ ] **5 user stories** (2 hrs)
  - Format: "As a [role], I want [capability], so that [value]"
  - Tool: Jira or Confluence
  - Example: Create for a feature you know well

- [ ] **RACI matrix** (1 hr)
  - Tool: Excel or Confluence
  - Create: For current project or initiative
  - Share: With stakeholders for alignment

- [ ] **Course enrollment** (1 hr)
  - Enroll: In PSM I or ECBA prep course
  - Schedule: 1st study session for this week

---

## 📊 Tracking Your Progress

### Method 1: Update JSON Status (Programmatic)
Edit `skills-inventory.json` to track:

```json
{
  "id": "ba-elicitation",
  "name": "Requirements Elicitation",
  "status": "in_progress",  // ← Change this
  "hoursCompleted": 0,       // ← Add this field
  "startDate": "2026-08-08",  // ← Add this field
  "targetCompletionDate": "2026-09-15"  // ← Add this field
}
```

### Method 2: Create a Progress Spreadsheet

**Google Sheets / Excel template:**

| Skill | Domain | Level | Status | Hours Planned | Hours Done | % Complete | Target Date | Notes |
|-------|--------|-------|--------|---------------|-----------|-----------|-------------|-------|
| Requirements Elicitation | BA | Beginner | in_progress | 50 | 12 | 24% | 2026-09-15 | Completed Udemy module 1 |
| BRD & FRD Writing | BA | Beginner | todo | 60 | 0 | 0% | 2026-09-30 | Starting next week |
| Scrum Framework | Agile | Beginner | in_progress | 35 | 8 | 23% | 2026-09-01 | PSM I course started |

### Method 3: Jira/Confluence Dashboard

**Create in Jira:**
1. New project: "Professional Development"
2. Create epic: "Business Analysis Skills"
3. Create tasks for each skill:
   - Task: "Requirements Elicitation (40–60 hrs)"
   - Status: To Do → In Progress → Done
   - Assignee: You
   - Due Date: Target completion
   - Labels: ba, beginner, priority-1

**Confluence Page:**
1. New page: "My Skills Dashboard"
2. Embed Jira query showing all "In Progress" skills
3. Monthly update of completed hours

---

## 📅 Your First 30 Days (Action Plan)

### Week 1: Foundation & Enrollment
**Time: 15–20 hours**

- [ ] Read SKILLS.md (1 hr)
- [ ] Complete quick wins (15 hrs)
  - [ ] Conduct stakeholder interview
  - [ ] Draft one-page BRD
  - [ ] Create process map
  - [ ] Write 5 user stories
  - [ ] Build RACI matrix
- [ ] Enroll in first course (1 hr)
- [ ] Update tracking spreadsheet (1 hr)

**Commit to tracking:**
```bash
git add SKILLS.md skills-inventory.json PROGRESS.md
git commit -m "Start: Business Analysis & Product Ownership learning journey"
git push
```

### Week 2: Deep Dive Begins
**Time: 10–15 hours**

- [ ] Complete first course module (8 hrs)
- [ ] Practice skills on real project (5 hrs)
  - Use knowledge from course
  - Apply to current work project
  - Get feedback
- [ ] Document learnings in Confluence (2 hrs)
- [ ] Update progress tracker (1 hr)

### Week 3: Momentum Build
**Time: 12–18 hours**

- [ ] Continue course (8 hrs)
- [ ] Practice project work (6 hrs)
- [ ] Join community/cohort (1 hr)
  - IIBA local chapter meeting
  - Scrum.org community forum
  - LinkedIn group discussion
- [ ] Update tracking (1 hr)

### Week 4: Consolidation & Planning
**Time: 10–15 hours**

- [ ] Complete course module (8 hrs)
- [ ] Peer review: Have someone review your BRD, process map, or user stories (2 hrs)
- [ ] Plan Month 2 learning (2 hrs)
  - Next domain or skill?
  - Course schedule
  - Practice projects
- [ ] Monthly progress review (1 hr)
  - Total hours logged
  - Skills progressed
  - Blockers/adjustments needed
- [ ] Update tracking (2 hrs)

**Total Month 1: 50–60 hours** ✅

---

## 🎯 Certification Activation Timeline

### For ECBA (Entry Certificate in Business Analysis)

**Month 1–2:**
- [ ] Enroll in ECBA prep course
- [ ] Study: Module 1–3 (20 hrs)
- [ ] Practice: Write 2 requirements documents
- [ ] Complete quick wins

**Month 2–3:**
- [ ] Study: Module 4–6 (20 hrs)
- [ ] Practice: Create 2 process maps, lead 1 UAT
- [ ] Take practice exams

**Month 4:**
- [ ] Final review (10 hrs)
- [ ] Take ECBA exam
- [ ] **Status:** `"status": "completed"`

### For PSM I (Scrum.org)

**Month 1–2:**
- [ ] Enroll in PSM I course
- [ ] Study: Scrum guide + course (20 hrs)
- [ ] Practice: Run 2 sprints (participate or lead)

**Month 2–3:**
- [ ] Practice exams: 80%+ score goal (10 hrs)
- [ ] Re-read Scrum guide

**Month 4:**
- [ ] Take PSM I exam
- [ ] **Status:** `"status": "completed"`

---

## 📚 Resource Links (One Click Away)

### Learning Platforms
- **Coursera (Business Analysis):** https://www.coursera.org/specializations/business-analysis
- **Scrum.org (PSM I):** https://www.scrum.org/professional-scrum-master-i
- **Pluralsight (Agile & BA):** https://www.pluralsight.com/courses/agile-fundamentals
- **Udemy:** Search "Business Analysis" or "Scrum" (usually $15–20)
- **LinkedIn Learning:** Included if your company has subscription

### Free Resources
- **Scrum Guide (PDF):** https://www.scrum.org/resources/scrum-guide (free, 13 pages)
- **IIBA BABoK:** Free overview at https://www.iiba.org/standards-and-certifications/
- **Trailhead (Salesforce):** https://trailhead.salesforce.com (100% free)
- **Atlassian (Jira/Confluence):** https://www.atlassian.com/training

### Tools (Set Up First)
- **Draw.io:** https://draw.io (free, no signup)
- **Miro:** https://miro.com (free tier available)
- **Jira Free Tier:** https://www.atlassian.com/software/jira/free
- **Confluence Free Tier:** https://www.atlassian.com/software/confluence/free

---

## ✅ Activation Checklist

**Do these this week:**

- [ ] Read SKILLS.md top to bottom (1 hr)
- [ ] Choose your starting domain (BA or Agile) (15 min)
- [ ] Enroll in first course (15 min)
- [ ] Complete ALL quick wins (15 hrs)
  - [ ] Stakeholder interview
  - [ ] One-page BRD
  - [ ] Process map (Draw.io)
  - [ ] 5 user stories
  - [ ] RACI matrix
- [ ] Set up tracking (choose one: JSON, spreadsheet, or Jira) (30 min)
- [ ] Schedule first study session (15 min)
- [ ] Join one community/forum (IIBA, Scrum.org, LinkedIn) (15 min)
- [ ] Commit progress to Git (10 min)

**Total activation time: 20–22 hours**

---

## 🔄 Monthly Review Cadence

**First Friday of each month:**

1. **Hours Logged:** Total study + practice hours
2. **Skills Progressed:** Which skills moved from todo → in_progress or in_progress → completed
3. **Certifications:** Any new enrollments or completed exams
4. **Projects:** How many real-world projects applied the new skills
5. **Blockers:** What slowed you down? (Time, access, unclear resources)
6. **Adjustments:** Change next month's plan if needed
7. **Celebrate:** Share wins with mentor, team, or community

**Update:**
- `skills-inventory.json` with progress
- Tracking spreadsheet or Jira board
- Monthly summary in Git commit message

---

## 💬 Get Accountability

**Pick one:**

1. **Find a Mentor**
   - Experienced PM, BA, or Scrum Master
   - Monthly 1-hour check-in
   - Reviews your work (BRDs, process maps, etc.)

2. **Join a Cohort**
   - Reforge cohort-based course (4 weeks, peer group)
   - IIBA study group (online or local chapter)
   - Scrum.org community forum

3. **Peer Accountability Partner**
   - Find someone also pursuing skills
   - Bi-weekly check-in (30 min)
   - Share progress, blockers, wins

4. **Tell Your Manager**
   - Share SKILLS.md and timeline
   - Ask for support (time, resources, practice opportunities)
   - Align with career goals

---

## 🚨 Common Blockers & Solutions

| Blocker | Solution |
|---------|----------|
| "No time" | Start with 5–8 hrs/week, not 10. Do quick wins first. |
| "Don't know where to start" | Start with ECBA or PSM I—both are clear, 6–8 week paths. |
| "Learning feels abstract" | Apply immediately. Write a real BRD, create a real process map. |
| "No practice projects" | Ask your manager for a project to lead. Volunteer for UAT. |
| "Exam anxiety" | Take 3–4 practice exams. Most people pass on first try (80%+). |
| "No mentor/support" | Join online community (Scrum.org, IIBA). Ask peers in Slack. |

---

## 📌 Next: Pick Your Path

**This is your choice—pick ONE:**

### Path A: Business Analysis Focus (Recommended if...)
- You're in a BA or requirements role
- You need to improve documentation skills
- You want to move into product or PM role later

**Start with:** ECBA certification + Requirements Elicitation skill
**Time:** 40–60 hrs over 6–8 weeks
**Outcome:** Certified Entry-level Business Analyst

### Path B: Agile Scrum Focus (Recommended if...)
- You want to be a Scrum Master or Agile Coach
- Your team is adopting Agile/Scrum
- You want to run sprints effectively

**Start with:** PSM I certification + Scrum Framework skill
**Time:** 30–40 hrs over 4–6 weeks
**Outcome:** Certified Scrum Master

### Path C: Product Ownership Focus (Recommended if...)
- You're in a product, PM, or leadership role
- You want to own a product roadmap
- You need backlog and strategy skills

**Start with:** Product Roadmapping + User Stories + Backlog Management
**Time:** 50–70 hrs over 8–10 weeks
**Outcome:** Foundation for CSPO certification (next)

---

## 📞 Ready to Start?

1. **Choose your path** (A, B, or C above)
2. **Enroll in first course** (use links above)
3. **Complete quick wins** (15 hours this week)
4. **Set up tracking** (spreadsheet or Jira)
5. **Commit to schedule** (6–10 hrs/week)

**First milestone:** Month 2 checkpoint
- Hours logged: 50–60
- Quick wins completed
- First course module done
- One practice project underway

---

**Questions? Next steps:**
- Check `SKILLS.md` for detailed resources
- Review `skills-inventory.json` for full skill list
- Create Jira tasks from quick wins
- Schedule weekly study time on calendar

**You're ready to activate! 🚀**
