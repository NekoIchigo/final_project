function onePagerApp() {
  const defaults = () => ({
    accuracy: "high",
    enforcement: "purgatory",
    retention: "short",
    content: "misinfo",
    factCheck: "expertise",
  });

  return {
    activePage: "page-1",
    scrollPercent: 0,
    editingNames: false,
    showAllInteractions: false,

    teamInfo: {
      groupName: "Ethical Bytes",
      courseSection: "IS 201 — Computer Ethics",
      members: [
        { name: "AMAN, Aldous John Reynold L.", role: "Master of Information Systems" },
        { name: "BELEN, Reydan John A.", role: "Master of Information Systems" },
        { name: "CRUZ, Diane J.", role: "Master of Information Systems" },
        { name: "DORIA, Paul Mark", role: "Master of Information Systems" },
        { name: "HANDOMON, Gera Mel", role: "Master of Information Systems" },
      ],
    },

    state: defaults(),

    init() {
      this.$nextTick(() => this.handleScroll());
    },

    handleScroll() {
      this.updateScrollProgress();
      this.updateActiveSection();
    },

    updateScrollProgress() {
      const doc = document.documentElement;
      const scrollable = doc.scrollHeight - doc.clientHeight;
      this.scrollPercent =
        scrollable > 0
          ? Math.min(100, Math.max(0, (doc.scrollTop / scrollable) * 100))
          : 0;
    },

    updateActiveSection() {
      const sectionIds = ["page-1", "page-2", "page-3", "page-4"];
      const navOffset = 130;
      const scrollPos = window.scrollY + navOffset;

      if (
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 24
      ) {
        this.activePage = "page-4";
        return;
      }

      let current = "page-1";
      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (el && el.offsetTop <= scrollPos) {
          current = id;
        }
      }
      this.activePage = current;
    },

    applyPreset(presetName) {
      if (presetName === "balanced") {
        this.state = defaults();
      } else if (presetName === "privacyFirst") {
        this.state = {
          accuracy: "high",
          enforcement: "purgatory",
          retention: "short",
          content: "facts",
          factCheck: "crowdsourcing",
        };
      } else if (presetName === "uncheckedDrift") {
        this.state = {
          accuracy: "low",
          enforcement: "shadowban",
          retention: "long",
          content: "ai",
          factCheck: "none",
        };
      }
    },

    resetDefaults() {
      this.state = defaults();
    },

    formatCell(val) {
      if (val === 0) return "0";
      return (val > 0 ? "+" : "") + val;
    },

    cellClass(val) {
      if (val > 0) return "cell-pos";
      if (val < 0) return "cell-neg";
      return "";
    },

    get activeRuleRows() {
      const s = this.state;
      const rows = [];

      // Single-variable base effects aligned with research notes
      if (s.accuracy === "high") {
        rows.push({
          label: "AI Detection Accuracy: High Accuracy",
          effects: {
            privacy: 0,
            trust: 5,
            sustainability: -10,
            speech: -5,
            quality: 10,
          },
        });
      } else {
        rows.push({
          label: "AI Detection Accuracy: Low Accuracy",
          effects: {
            privacy: 0,
            trust: -10,
            sustainability: -10,
            speech: -10,
            quality: -10,
          },
        });
      }

      if (s.enforcement === "removal") {
        rows.push({
          label: "Enforcement Action: Removal & Account Ban",
          effects: {
            privacy: 0,
            trust: 5,
            sustainability: 0,
            speech: -15,
            quality: 5,
          },
        });
      } else if (s.enforcement === "purgatory") {
        rows.push({
          label: "Enforcement Action: Purgatory (Temporary Hold + Appeal)",
          effects: {
            privacy: 5,
            trust: 10,
            sustainability: 0,
            speech: 5,
            quality: 5,
          },
        });
      } else {
        rows.push({
          label: "Enforcement Action: Shadow Ban",
          effects: {
            privacy: -10,
            trust: -15,
            sustainability: 0,
            speech: -15,
            quality: -10,
          },
        });
      }

      if (s.retention === "short") {
        rows.push({
          label: "User Data Retention: Short Term",
          effects: {
            privacy: 5,
            trust: 5,
            sustainability: 5,
            speech: 0,
            quality: 5,
          },
        });
      } else {
        rows.push({
          label: "User Data Retention: Long Term",
          effects: {
            privacy: -5,
            trust: -5,
            sustainability: -10,
            speech: 0,
            quality: -10,
          },
        });
      }

      if (s.content === "facts") {
        rows.push({
          label: "Social Media Content: Facts / Expertise-Based",
          effects: {
            privacy: 0,
            trust: 10,
            sustainability: 0,
            speech: 10,
            quality: 15,
          },
        });
      } else if (s.content === "misinfo") {
        rows.push({
          label: "Social Media Content: User-Generated Misinformation",
          effects: {
            privacy: 0,
            trust: -10,
            sustainability: 0,
            speech: -5,
            quality: -15,
          },
        });
      } else {
        rows.push({
          label: "Social Media Content: AI-Generated Content",
          effects: {
            privacy: 0,
            trust: -10,
            sustainability: -5,
            speech: -5,
            quality: -15,
          },
        });
      }

      if (s.factCheck === "expertise") {
        rows.push({
          label: "Fact-Checking Efforts: Expertise-Based",
          effects: {
            privacy: 0,
            trust: 10,
            sustainability: -10,
            speech: 5,
            quality: 15,
          },
        });
      } else if (s.factCheck === "crowdsourcing") {
        rows.push({
          label: "Fact-Checking Efforts: Crowdsourcing",
          effects: {
            privacy: 0,
            trust: 10,
            sustainability: 0,
            speech: 5,
            quality: 10,
          },
        });
      } else {
        rows.push({
          label: "Fact-Checking Efforts: No Effort",
          effects: {
            privacy: 0,
            trust: -10,
            sustainability: 5,
            speech: -5,
            quality: -15,
          },
        });
      }

      if (s.retention === "long" && s.accuracy === "high") {
        rows.push({
          label: "Interaction: Long Term Retention + High AI Accuracy",
          effects: {
            privacy: -15,
            trust: 0,
            sustainability: -10,
            speech: 0,
            quality: -10,
          },
        });
      }
      if (s.retention === "short" && s.accuracy === "high") {
        rows.push({
          label: "Interaction: Short Term Retention + High AI Accuracy",
          effects: {
            privacy: 0,
            trust: 0,
            sustainability: 0,
            speech: 0,
            quality: 10,
          },
        });
      }
      if (s.enforcement === "shadowban" && s.retention === "long") {
        rows.push({
          label: "Interaction: Shadow Ban + Long Term Retention",
          effects: {
            privacy: -20,
            trust: -10,
            sustainability: 0,
            speech: 0,
            quality: 0,
          },
        });
      }
      if (s.enforcement === "purgatory" && s.retention === "short") {
        rows.push({
          label: "Interaction: Purgatory + Short Term Retention",
          effects: {
            privacy: 10,
            trust: 10,
            sustainability: 0,
            speech: 0,
            quality: 0,
          },
        });
      }
      if (
        s.content === "facts" &&
        (s.enforcement === "removal" || s.enforcement === "shadowban")
      ) {
        rows.push({
          label:
            "Interaction: Facts/Expertise Content + Removal/Ban or Shadow Ban",
          effects: {
            privacy: 0,
            trust: 0,
            sustainability: 0,
            speech: -20,
            quality: -15,
          },
        });
      }
      if (s.content === "facts" && s.enforcement === "purgatory") {
        rows.push({
          label: "Interaction: Facts/Expertise Content + Purgatory",
          effects: {
            privacy: 0,
            trust: 0,
            sustainability: 0,
            speech: 15,
            quality: 0,
          },
        });
      }
      if (
        (s.content === "misinfo" || s.content === "ai") &&
        s.factCheck === "none"
      ) {
        rows.push({
          label: "Interaction: Misinfo/AI Content + No Fact-Checking",
          effects: {
            privacy: 0,
            trust: 0,
            sustainability: 0,
            speech: 0,
            quality: -25,
          },
        });
      }
      if (
        (s.content === "misinfo" || s.content === "ai") &&
        s.factCheck === "expertise"
      ) {
        rows.push({
          label: "Interaction: Misinfo/AI Content + Expertise Fact-Checking",
          effects: {
            privacy: 0,
            trust: 0,
            sustainability: -15,
            speech: 0,
            quality: 20,
          },
        });
      }
      if (s.accuracy === "high" && s.factCheck === "none") {
        rows.push({
          label: "Interaction: High Accuracy + No Fact-Checking",
          effects: {
            privacy: 0,
            trust: -10,
            sustainability: 0,
            speech: -10,
            quality: 0,
          },
        });
      }
      if (
        s.accuracy === "high" &&
        (s.factCheck === "crowdsourcing" || s.factCheck === "expertise")
      ) {
        rows.push({
          label:
            "Interaction: High Accuracy + Crowdsourcing or Expertise Verification",
          effects: {
            privacy: 0,
            trust: 10,
            sustainability: 0,
            speech: 0,
            quality: 0,
          },
        });
      }
      if (s.enforcement === "shadowban" && s.factCheck === "none") {
        rows.push({
          label: "Interaction: Shadow Ban + No Fact-Checking",
          effects: {
            privacy: 0,
            trust: 0,
            sustainability: 0,
            speech: 0,
            quality: -10,
          },
        });
      }

      return rows;
    },

    get displayedRuleRows() {
      if (!this.showAllInteractions) return this.activeRuleRows;
      const allInteractions = [
        {
          label: "[All Interaction] Long Term Retention + High AI Accuracy",
          effects: {
            privacy: -15,
            trust: 0,
            sustainability: -10,
            speech: 0,
            quality: -10,
          },
        },
        {
          label: "[All Interaction] Short Term Retention + High AI Accuracy",
          effects: {
            privacy: 0,
            trust: 0,
            sustainability: 0,
            speech: 0,
            quality: 10,
          },
        },
        {
          label: "[All Interaction] Shadow Ban + Long Term Retention",
          effects: {
            privacy: -20,
            trust: -10,
            sustainability: 0,
            speech: 0,
            quality: 0,
          },
        },
        {
          label: "[All Interaction] Purgatory + Short Term Retention",
          effects: {
            privacy: 10,
            trust: 10,
            sustainability: 0,
            speech: 0,
            quality: 0,
          },
        },
        {
          label:
            "[All Interaction] Facts/Expertise Content + Removal/Ban or Shadow Ban",
          effects: {
            privacy: 0,
            trust: 0,
            sustainability: 0,
            speech: -20,
            quality: -15,
          },
        },
        {
          label: "[All Interaction] Facts/Expertise Content + Purgatory",
          effects: {
            privacy: 0,
            trust: 0,
            sustainability: 0,
            speech: 15,
            quality: 0,
          },
        },
        {
          label: "[All Interaction] Misinfo/AI Content + No Fact-Checking",
          effects: {
            privacy: 0,
            trust: 0,
            sustainability: 0,
            speech: 0,
            quality: -25,
          },
        },
        {
          label:
            "[All Interaction] Misinfo/AI Content + Expertise Fact-Checking",
          effects: {
            privacy: 0,
            trust: 0,
            sustainability: -15,
            speech: 0,
            quality: 20,
          },
        },
        {
          label: "[All Interaction] High Accuracy + No Fact-Checking",
          effects: {
            privacy: 0,
            trust: -10,
            sustainability: 0,
            speech: -10,
            quality: 0,
          },
        },
        {
          label:
            "[All Interaction] High Accuracy + Crowdsourcing or Expertise Verification",
          effects: {
            privacy: 0,
            trust: 10,
            sustainability: 0,
            speech: 0,
            quality: 0,
          },
        },
        {
          label: "[All Interaction] Shadow Ban + No Fact-Checking",
          effects: {
            privacy: 0,
            trust: 0,
            sustainability: 0,
            speech: 0,
            quality: -10,
          },
        },
      ];
      return [...this.activeRuleRows, ...allInteractions];
    },

    get totals() {
      const sum = {
        privacy: 0,
        trust: 0,
        sustainability: 0,
        speech: 0,
        quality: 0,
      };
      for (const row of this.activeRuleRows) {
        sum.privacy += row.effects.privacy;
        sum.trust += row.effects.trust;
        sum.sustainability += row.effects.sustainability;
        sum.speech += row.effects.speech;
        sum.quality += row.effects.quality;
      }
      return sum;
    },

    clamp(val) {
      return Math.max(0, Math.min(100, 50 + val));
    },

    get indicators() {
      const t = this.totals;
      return [
        {
          key: "privacy",
          name: "User Privacy & Data Minimization",
          domain: "Privacy, Data and Digital Rights",
          delta: t.privacy,
          score: this.clamp(t.privacy),
          barGradient: "linear-gradient(90deg, #211F32 0%, #2A6482 100%)",
        },
        {
          key: "trust",
          name: "Platform Trust & Legitimacy",
          domain: "Governance / Social Impact",
          delta: t.trust,
          score: this.clamp(t.trust),
          barGradient: "linear-gradient(90deg, #2A6482 0%, #3B82A4 100%)",
        },
        {
          key: "sustainability",
          name: "Environmental Sustainability",
          domain: "Computing & Sustainability",
          delta: t.sustainability,
          score: this.clamp(t.sustainability),
          barGradient: "linear-gradient(90deg, #1D4A62 0%, #599DBB 100%)",
        },
        {
          key: "speech",
          name: "Perceived Freedom of Speech",
          domain: "Equity and Social Justice",
          delta: t.speech,
          score: this.clamp(t.speech),
          barGradient: "linear-gradient(90deg, #2A6482 0%, #3B82A4 100%)",
        },
        {
          key: "quality",
          name: "Social Media Data Quality",
          domain: "Computing & Sustainability",
          delta: t.quality,
          score: this.clamp(t.quality),
          barGradient: "linear-gradient(90deg, #211F32 0%, #3B82A4 100%)",
        },
      ];
    },

    get summary() {
      const s = this.state;
      const whyChanged = [];
      const whoGainsLoses = [];

      if (s.retention === "long") {
        whyChanged.push(
          "Long-term data retention increases storage/compute strain and risks temporal drift or recursive model degradation.",
        );
        whoGainsLoses.push(
          "Archival monitoring gains historical logs, while user privacy and environmental sustainability lose ground.",
        );
      } else {
        whyChanged.push(
          "Short-term retention supports data minimization and lowers ongoing storage overhead.",
        );
        whoGainsLoses.push(
          "Users gain privacy protection and data minimization, while long-term historical auditing has a shorter window.",
        );
      }

      if (s.enforcement === "shadowban") {
        whyChanged.push(
          "Shadow banning suppresses visibility without explicit notice, hurting transparency and perceived fairness.",
        );
        whoGainsLoses.push(
          "Platforms avoid public pushback, while targeted users face opaque reach suppression without clear appeal paths.",
        );
      } else if (s.enforcement === "purgatory") {
        whyChanged.push(
          "Purgatory routes flagged posts into a temporary hold with review and communication rather than immediate erasure.",
        );
        whoGainsLoses.push(
          "Legitimate speakers and reviewers gain due-process visibility, while moderators handle active review queues.",
        );
      } else {
        whyChanged.push(
          "Removal and account bans act decisively on improper behavior but carry strong speech restriction risks.",
        );
        whoGainsLoses.push(
          "Targets of severe violations are removed quickly, while accounts with borderline or factual posts risk over-removal.",
        );
      }

      if (
        s.factCheck === "none" &&
        (s.content === "misinfo" || s.content === "ai")
      ) {
        whyChanged.push(
          "Unchecked misinformation or synthetic content with no fact-checking sharply erodes data quality.",
        );
        whoGainsLoses.push(
          "Low-friction posting persists briefly, while readers face higher misinformation noise and lower feed credibility.",
        );
      } else if (s.factCheck === "expertise") {
        whyChanged.push(
          "Expertise-based fact-checking strengthens credibility, though intensive verification adds energy and review costs.",
        );
        whoGainsLoses.push(
          "Audiences gain verified context and higher trust, while verification workflows require heavier resource investment.",
        );
      } else if (s.factCheck === "crowdsourcing") {
        whyChanged.push(
          "Crowdsourced verification helps contextualize claims and bolster legitimacy alongside broader community input.",
        );
        whoGainsLoses.push(
          "Community participants and readers gain context, while contested claims may take time to verify.",
        );
      }

      const ranked = [...this.indicators].sort((a, b) => b.score - a.score);
      const highest = ranked[0];
      const lowest = ranked[ranked.length - 1];
      const tradeOff = `Current choices lean strongest on ${highest.name} (${highest.score}/100) and are most constrained on ${lowest.name} (${lowest.score}/100). Adjusting enforcement, data retention, or fact-checking shifts the balance across privacy, speech, trust, data quality, and sustainability.`;

      return { whyChanged, whoGainsLoses, tradeOff };
    },
  };
}
