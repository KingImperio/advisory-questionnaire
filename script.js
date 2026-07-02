// ===== Survey State =====
let currentStep = 1;
const totalSteps = 9;

// ===== Navigation =====
function nextStep() {
  if (currentStep < totalSteps) {
    // Validate current step
    if (!validateStep(currentStep)) return;

    // Save current step data
    saveStepData(currentStep);

    currentStep++;
    showStep(currentStep);
  } else if (currentStep === totalSteps) {
    // Save final step and show completion
    saveStepData(currentStep);
    showCompletion();
  }
}

function prevStep() {
  if (currentStep > 1) {
    currentStep--;
    showStep(currentStep);
  }
}

function showStep(step) {
  // Hide all steps
  document.querySelectorAll('.survey-step').forEach(s => s.classList.remove('active'));

  // Show current step
  const target = document.querySelector(`[data-step="${step}"]`);
  if (target) target.classList.add('active');

  // Update progress bar
  const progress = (step / totalSteps) * 100;
  document.getElementById('progressBar').style.width = `${progress}%`;

  // Update step indicator
  document.getElementById('stepIndicator').textContent = `Step ${step} / ${totalSteps}`;

  // Update nav buttons
  document.getElementById('prevBtn').style.visibility = step === 1 ? 'hidden' : 'visible';
  document.getElementById('nextBtn').textContent = step === totalSteps ? 'Submit →' : 'Next →';

  // Scroll to top
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

// ===== Validation =====
function validateStep(step) {
  const section = document.querySelector(`[data-step="${step}"]`);
  const required = section.querySelectorAll('[required]');
  let valid = true;

  required.forEach(field => {
    if (!field.value.trim()) {
      field.style.borderColor = 'var(--danger)';
      valid = false;
      field.addEventListener('input', () => {
        field.style.borderColor = '';
      }, { once: true });
    }
  });

  if (!valid) {
    // Shake animation on first invalid field
    const firstInvalid = section.querySelector('[style*="border-color: var(--danger)"]') || section.querySelector('[required]:invalid');
    if (firstInvalid) {
      firstInvalid.focus();
      firstInvalid.style.animation = 'none';
      firstInvalid.offsetHeight; // trigger reflow
      firstInvalid.style.animation = 'shake 0.3s ease';
    }
  }

  return valid;
}

// ===== Save Data =====
const surveyData = {};

function saveStepData(step) {
  const section = document.querySelector(`[data-step="${step}"]`);

  // Text inputs & textareas
  section.querySelectorAll('input[type="text"], input[type="email"], input[type="tel"], input[type="date"], textarea').forEach(input => {
    if (input.id) surveyData[input.id] = input.value;
  });

  // Radio buttons
  section.querySelectorAll('input[type="radio"]:checked').forEach(radio => {
    surveyData[radio.name] = radio.value;
  });

  // Checkboxes (collect as arrays)
  const checkboxGroups = {};
  section.querySelectorAll('input[type="checkbox"]:checked').forEach(cb => {
    if (!checkboxGroups[cb.name]) checkboxGroups[cb.name] = [];
    checkboxGroups[cb.name].push(cb.value);
  });
  Object.assign(surveyData, checkboxGroups);
}

// ===== Conditional Fields =====
document.addEventListener('DOMContentLoaded', () => {
  // FCA status -> show/hide relevant fields
  document.querySelectorAll('input[name="fcaStatus"]').forEach(radio => {
    radio.addEventListener('change', () => {
      const fcaNum = document.getElementById('fcaNumberGroup');
      const arFirm = document.getElementById('arFirmGroup');

      fcaNum.style.display = 'none';
      arFirm.style.display = 'none';

      if (radio.value === 'authorized') {
        fcaNum.style.display = 'block';
      } else if (radio.value === 'ar') {
        arFirm.style.display = 'block';
      }
    });
  });

  // Other service -> show textarea
  const otherCheckbox = document.querySelector('input[value="other"]');
  if (otherCheckbox) {
    otherCheckbox.addEventListener('change', () => {
      document.getElementById('otherServiceGroup').style.display =
        otherCheckbox.checked ? 'block' : 'none';
    });
  }

  // AI enabled -> show/hide AI questions
  document.querySelectorAll('input[name="aiEnabled"]').forEach(radio => {
    radio.addEventListener('change', () => {
      document.getElementById('aiQuestions').style.display =
        radio.value !== 'no' ? 'block' : 'none';
    });
  });

  // Budget -> show amount field
  document.querySelectorAll('input[name="budget"]').forEach(radio => {
    radio.addEventListener('change', () => {
      document.getElementById('budgetAmountGroup').style.display =
        radio.value !== 'free' ? 'block' : 'none';
    });
  });
});

// ===== Completion =====
function showCompletion() {
  document.querySelectorAll('.survey-step').forEach(s => s.classList.remove('active'));
  const complete = document.querySelector('[data-step="complete"]');
  complete.style.display = 'block';
  complete.classList.add('active');

  // Update UI
  document.getElementById('progressBar').style.width = '100%';
  document.getElementById('stepIndicator').textContent = 'Complete ✓';
  document.getElementById('prevBtn').style.visibility = 'hidden';
  document.getElementById('nextBtn').style.display = 'none';

  // Build summary
  buildSummary();
}

function buildSummary() {
  const summary = document.getElementById('completionSummary');

  const sections = [
    {
      title: '🏢 Business Basics',
      fields: [
        { key: 'Company Name', value: surveyData.companyName },
        { key: 'Companies House', value: surveyData.companyReg },
        { key: 'FCA Status', value: formatFCAStatus(surveyData.fcaStatus) },
        { key: 'FCA Number', value: surveyData.fcaNumber },
        { key: 'Principal Firm', value: surveyData.arFirm },
        { key: 'Domain', value: surveyData.domain },
        { key: 'Email', value: surveyData.email },
        { key: 'Phone', value: surveyData.phone },
        { key: 'Office', value: surveyData.officeAddress },
      ]
    },
    {
      title: '💼 Services',
      fields: [
        { key: 'Services', value: formatArray(surveyData.services) },
        { key: 'Other Services', value: surveyData.otherService },
        { key: 'Service Descriptions', value: surveyData.serviceDescription },
        { key: 'Business Model', value: surveyData.businessModel },
        { key: 'Deal Size', value: surveyData.dealSize },
        { key: 'Unique Edge', value: surveyData.uniqueEdge },
        { key: 'Track Record', value: surveyData.trackRecord },
      ]
    },
    {
      title: '🎯 Target Clients',
      fields: [
        { key: 'Segments', value: formatArray(surveyData.segments) },
        { key: 'Industries', value: surveyData.industries },
        { key: 'Client Examples', value: surveyData.clientExamples },
        { key: 'Geography', value: surveyData.geography },
      ]
    },
    {
      title: '👥 Team',
      fields: [
        { key: 'Team Size', value: surveyData.teamSize },
        { key: 'Team Roles', value: surveyData.teamRoles },
        { key: 'Founder Story', value: surveyData.founderStory },
        { key: 'Photos', value: surveyData.photos },
        { key: 'Awards', value: surveyData.awards },
      ]
    },
    {
      title: '📝 Content',
      fields: [
        { key: 'Existing Content', value: formatArray(surveyData.content) },
        { key: 'Testimonials', value: surveyData.testimonials },
        { key: 'Inspiration Sites', value: surveyData.competitorSites },
        { key: 'Existing Copy', value: surveyData.existingContent },
      ]
    },
    {
      title: '🤖 AI Examiner',
      fields: [
        { key: 'AI Enabled', value: formatAIStatus(surveyData.aiEnabled) },
        { key: 'Questions', value: surveyData.aiQuestionsList },
        { key: 'Output', value: surveyData.aiOutput },
        { key: 'Lead Routing', value: surveyData.aiLeads },
        { key: 'Follow-up', value: surveyData.aiFollowup },
      ]
    },
    {
      title: '⚙️ Technical',
      fields: [
        { key: 'Features', value: formatArray(surveyData.features) },
        { key: 'CRM', value: surveyData.crm },
        { key: 'Email Marketing', value: surveyData.emailMarketing },
        { key: 'Analytics', value: surveyData.analytics },
        { key: 'Languages', value: surveyData.languages },
      ]
    },
    {
      title: '⚖️ Compliance',
      fields: [
        { key: 'Privacy Policy', value: surveyData.privacy },
        { key: 'Terms of Use', value: surveyData.terms },
        { key: 'Disclaimers', value: surveyData.disclaimers },
        { key: 'Compliance Approver', value: surveyData.complianceApprover },
        { key: 'ICO Registration', value: surveyData.icoRegistration },
      ]
    },
    {
      title: '📅 Timeline',
      fields: [
        { key: 'Launch Date', value: surveyData.launchDate },
        { key: 'Content Deadline', value: surveyData.contentDeadline },
        { key: 'Budget', value: formatBudget(surveyData.budget) },
        { key: 'Budget Amount', value: surveyData.budgetAmount },
        { key: 'Approver', value: surveyData.approver },
        { key: 'Priority', value: surveyData.priority },
        { key: 'Additional Notes', value: surveyData.additionalNotes },
      ]
    },
  ];

  let html = '';
  sections.forEach(section => {
    const filledFields = section.fields.filter(f => f.value && f.value.length > 0);
    if (filledFields.length === 0) return;

    html += `<h3>${section.title}</h3>`;
    filledFields.forEach(field => {
      const value = typeof field.value === 'string' && field.value.length > 200
        ? field.value.substring(0, 200) + '...'
        : field.value;
      html += `
        <div class="summary-item">
          <div class="summary-key">${field.key}</div>
          <div class="summary-value">${escapeHtml(value)}</div>
        </div>
      `;
    });
  });

  summary.innerHTML = html;
}

// ===== Helpers =====
function formatArray(arr) {
  if (!arr || !Array.isArray(arr) || arr.length === 0) return '';
  return arr.map(v => v.replace(/-/g, ' ').replace(/\b\w/g, l => l.toUpperCase())).join(', ');
}

function formatFCAStatus(val) {
  const map = {
    'authorized': 'FCA Authorized',
    'ar': 'Appointed Representative',
    'exempt': 'Exempt',
    'none': 'Not FCA Authorized'
  };
  return map[val] || val;
}

function formatAIStatus(val) {
  const map = {
    'yes-ai': 'Yes — AI-powered',
    'yes-form': 'Yes — Smart form (no AI)',
    'no': 'No — Contact form only'
  };
  return map[val] || val;
}

function formatBudget(val) {
  const map = {
    'paid': 'Paying full rate',
    'discount': 'Family discount',
    'free': 'Family favor'
  };
  return map[val] || val;
}

function escapeHtml(str) {
  if (!str) return '';
  const div = document.createElement('div');
  div.textContent = str;
  return div.innerHTML;
}

// ===== Export =====
function downloadSummary() {
  const blob = new Blob([JSON.stringify(surveyData, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `advisory-questionnaire-${new Date().toISOString().split('T')[0]}.json`;
  a.click();
  URL.revokeObjectURL(url);
}

function copyToClipboard() {
  const text = JSON.stringify(surveyData, null, 2);
  navigator.clipboard.writeText(text).then(() => {
    const btn = event.target;
    const original = btn.textContent;
    btn.textContent = 'Copied!';
    btn.style.background = 'var(--success)';
    setTimeout(() => {
      btn.textContent = original;
      btn.style.background = '';
    }, 2000);
  });
}

function resetSurvey() {
  if (!confirm('Are you sure? This will clear all your answers.')) return;

  // Clear all inputs
  document.querySelectorAll('input[type="text"], input[type="email"], input[type="tel"], input[type="date"], textarea').forEach(input => {
    input.value = '';
  });

  document.querySelectorAll('input[type="radio"], input[type="checkbox"]').forEach(input => {
    input.checked = false;
  });

  // Reset state
  Object.keys(surveyData).forEach(key => delete surveyData[key]);

  // Reset UI
  document.getElementById('nextBtn').style.display = '';
  currentStep = 1;
  showStep(1);
}

// ===== Shake Animation =====
const style = document.createElement('style');
style.textContent = `
  @keyframes shake {
    0%, 100% { transform: translateX(0); }
    20% { transform: translateX(-4px); }
    40% { transform: translateX(4px); }
    60% { transform: translateX(-4px); }
    80% { transform: translateX(4px); }
  }
`;
document.head.appendChild(style);
