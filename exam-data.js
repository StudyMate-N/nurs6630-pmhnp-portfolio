// NURS-6630 Exam Practice Bank
// Source: Walden NURS-6630C Spring 2026 Midterm Practice Test
//
// IMPORTANT — PRIVACY NOTE:
// These questions are from a Walden University course. The questions and structure
// are reproduced here as a personal study tool for the author only. This module is
// intentionally NOT linked from the main portfolio landing page by default.
// To access it, the user must navigate directly.

window.EXAM_DATA = {
  meta: {
    title: "NURS-6630C Practice Exams",
    course: "NURS-6630C: Psychopharmacological Approaches to Treat Psychopathology",
    author: "Pearl Graham",
    program: "Walden University",
    instructor: "Dr. Gryzenia",
    date: "Spring 2026",
  },

  // Topic taxonomy — maps to study guide sections for cross-linking
  topics: {
    "antidepressants":      { label: "Antidepressants",            guideSection: "antidepressants" },
    "anxiolytics":          { label: "Anxiolytics & Sleep",        guideSection: "anxiolytics"     },
    "antipsychotics":       { label: "Antipsychotics",             guideSection: "antipsychotics"  },
    "mood-stabilizers":     { label: "Mood Stabilizers",           guideSection: "mood"            },
    "adhd":                 { label: "ADHD & Stimulants",          guideSection: "adhd"            },
    "sud":                  { label: "Substance Use Disorders",    guideSection: "sud"             },
    "cognitive":            { label: "Cognitive Disorders",        guideSection: "cognitive"       },
    "neuropharm":           { label: "Neuropharmacology",          guideSection: "neuro"           },
    "interactions":         { label: "Drug Interactions",          guideSection: "antidepressants" },
    "lifespan":             { label: "Lifespan / Geriatric",       guideSection: "lifespan"        },
    "legal-ethical":        { label: "Legal & Ethical",            guideSection: "legal"           },
    "adherence":            { label: "Adherence & Communication",  guideSection: "adherence"       },
    "deprescribing":        { label: "De-Prescribing",             guideSection: "deprescribing"   },
  },

  exams: {
    // ──────────────────────────────────────────────────────────────
    // MIDTERM PRACTICE EXAM — 100 questions
    // ──────────────────────────────────────────────────────────────
    midterm: {
      id: "midterm",
      title: "Midterm Practice Exam",
      subtitle: "Weeks 1–5 content — MDD, anxiety, sleep, antidepressants, interactions",
      totalQuestions: 100,
      timeLimit: 90,  // minutes
      passingScore: 75,
      available: true,
      questions: [
        {
          n: 1,
          stem: "A patient on an MAOI for treatment-resistant depression is shopping for an over-the-counter cold medication. Which of the following ingredients should the PMHNP specifically warn the patient to avoid?",
          options: [
            "Pseudoephedrine",
            "Acetaminophen",
            "Guaifenesin",
            "Diphenhydramine"
          ],
          correct: 0,
          rationale: "Pseudoephedrine is a sympathomimetic decongestant that can cause a dangerous hypertensive crisis when combined with an MAOI. Patients on MAOIs must avoid all over-the-counter sympathomimetics.",
          topic: "interactions"
        },
        {
          n: 2,
          stem: "A 62-year-old male is started on amitriptyline for treatment-resistant depression and reports significant daytime drowsiness. What is the best initial intervention?",
          options: [
            "Discontinue amitriptyline and start an SSRI",
            "Take the medication at bedtime",
            "Add modafinil for daytime alertness",
            "Reduce the dose by 50%"
          ],
          correct: 1,
          rationale: "TCAs are sedating due to H1 antihistamine and anticholinergic activity. Shifting the dose to bedtime allows the sedation to occur during sleep — a simple, effective first step before changing medications.",
          topic: "antidepressants"
        },
        {
          n: 3,
          stem: "A patient on valproate for bipolar disorder reports significant hair thinning. The medication has otherwise been effective. What is the most appropriate intervention?",
          options: [
            "Discontinue valproate",
            "Switch to lithium",
            "Add biotin and zinc supplements",
            "Reduce the dose"
          ],
          correct: 2,
          rationale: "Valproate-induced alopecia is a well-known side effect typically managed with zinc and biotin supplementation — without discontinuing a mood stabilizer that is otherwise working.",
          topic: "mood-stabilizers"
        },
        {
          n: 4,
          stem: "A patient on sertraline reports new-onset bruxism (teeth grinding). What is the most appropriate intervention?",
          options: [
            "Add buspirone",
            "Switch to a different SSRI",
            "Add a benzodiazepine at bedtime",
            "Recommend a mouthguard only"
          ],
          correct: 0,
          rationale: "Buspirone is the evidence-based treatment for SSRI-induced bruxism. It allows the SSRI to be continued while managing the side effect.",
          topic: "antidepressants"
        },
        {
          n: 5,
          stem: "A patient on venlafaxine for MDD reports sexual dysfunction. The depression has only partially responded. What is the best intervention?",
          options: [
            "Discontinue venlafaxine",
            "Add bupropion",
            "Switch to mirtazapine",
            "Decrease the venlafaxine dose"
          ],
          correct: 1,
          rationale: "Bupropion (an NDRI) can counteract SNRI-induced sexual dysfunction through its dopaminergic and noradrenergic activity, while allowing the partially effective venlafaxine to be continued and titrated to full response.",
          topic: "antidepressants"
        },
        {
          n: 6,
          stem: "Which of the following analgesics is absolutely contraindicated in a patient taking an MAOI?",
          options: [
            "Acetaminophen",
            "Ibuprofen",
            "Meperidine",
            "Naproxen"
          ],
          correct: 2,
          rationale: "Meperidine combined with an MAOI carries a high risk of fatal serotonin syndrome. This combination is absolutely contraindicated.",
          topic: "interactions"
        },
        {
          n: 7,
          stem: "A patient presents with MDD with psychotic features. According to APA guidelines, what is the recommended pharmacotherapy?",
          options: [
            "Antidepressant monotherapy",
            "Antipsychotic monotherapy",
            "Combination of an antidepressant and an antipsychotic",
            "ECT only"
          ],
          correct: 2,
          rationale: "APA guidelines recommend combination therapy with an antidepressant plus an antipsychotic as first-line for MDD with psychotic features. ECT is also effective but is typically reserved for severe or treatment-resistant cases.",
          topic: "antidepressants"
        },
        {
          n: 8,
          stem: "A patient newly started on venlafaxine for GAD reports increased anxiety and jitteriness in the first week. The patient is otherwise tolerating the medication. What is the most appropriate intervention?",
          options: [
            "Discontinue venlafaxine immediately",
            "Switch to fluoxetine",
            "Add a short-term benzodiazepine",
            "Add buspirone"
          ],
          correct: 2,
          rationale: "Early SNRI-induced anxiety/activation is common and time-limited. Short-term benzodiazepine bridge therapy manages symptoms while the SNRI takes full effect over 4–6 weeks.",
          topic: "anxiolytics"
        },
        {
          n: 9,
          stem: "Which antidepressant should be used with caution in a patient with uncontrolled hypertension and cardiovascular disease?",
          options: [
            "Sertraline",
            "Venlafaxine",
            "Fluoxetine",
            "Escitalopram"
          ],
          correct: 1,
          rationale: "Venlafaxine (an SNRI) is associated with dose-dependent increases in blood pressure and heart rate, making it less ideal in patients with cardiovascular disease. SSRIs are preferred in this population.",
          topic: "antidepressants"
        },
        {
          n: 10,
          stem: "A patient on phenelzine asks about taking pseudoephedrine for a cold. What should the PMHNP advise?",
          options: [
            "It should be avoided due to risk of hypertensive crisis",
            "It is safe to take at standard doses",
            "It can be taken if blood pressure is monitored",
            "It is safe only with the immediate-release formulation"
          ],
          correct: 0,
          rationale: "The combination of pseudoephedrine and an MAOI can precipitate a life-threatening hypertensive crisis. It must be strictly avoided.",
          topic: "interactions"
        },
        {
          n: 11,
          stem: "A 45-year-old commercial truck driver has GAD and needs an anxiolytic that will not impair driving safety. Which medication is most appropriate?",
          options: [
            "Diazepam",
            "Lorazepam",
            "Buspirone",
            "Hydroxyzine"
          ],
          correct: 2,
          rationale: "Buspirone is a non-sedating anxiolytic with no impairment of psychomotor function, making it ideal for patients who must remain alert. Benzodiazepines and hydroxyzine are sedating.",
          topic: "anxiolytics"
        },
        {
          n: 12,
          stem: "A patient on an SSRI complains of insomnia. Which medication class should the PMHNP avoid recommending?",
          options: [
            "Trazodone",
            "Melatonin",
            "Ramelteon",
            "First-generation antihistamines"
          ],
          correct: 3,
          rationale: "First-generation antihistamines have significant anticholinergic burden and can worsen cognitive function and cause paradoxical agitation. They are not preferred sleep aids, especially with SSRIs.",
          topic: "anxiolytics"
        },
        {
          n: 13,
          stem: "A patient on tranylcypromine presents to the emergency department with agitation, confusion, diaphoresis, and muscle rigidity after starting a new medication. What is the most likely diagnosis?",
          options: [
            "Neuroleptic malignant syndrome",
            "Serotonin syndrome",
            "Anticholinergic toxicity",
            "Lithium toxicity"
          ],
          correct: 1,
          rationale: "The triad of mental status changes, autonomic instability, and neuromuscular hyperactivity in a patient on an MAOI is classic for serotonin syndrome, particularly after introduction of another serotonergic agent.",
          topic: "interactions"
        },
        {
          n: 14,
          stem: "Which of the following medications is contraindicated with MAOIs due to risk of paradoxical hypertension?",
          options: [
            "Clonidine",
            "Amlodipine",
            "Hydrochlorothiazide",
            "Lisinopril"
          ],
          correct: 0,
          rationale: "Clonidine combined with MAOIs can cause dangerous paradoxical hypertensive reactions and should be avoided.",
          topic: "interactions"
        },
        {
          n: 15,
          stem: "A patient newly started on fluoxetine reports mild nausea after taking the medication on an empty stomach. What is the best initial intervention?",
          options: [
            "Discontinue fluoxetine",
            "Switch to a different SSRI",
            "Take fluoxetine with food",
            "Add an antiemetic"
          ],
          correct: 2,
          rationale: "GI upset is common with SSRIs in the first 1–2 weeks and is easily managed by taking the medication with food. This is the simplest, safest first step.",
          topic: "antidepressants"
        },
        {
          n: 16,
          stem: "A patient is being started on tranylcypromine. Which dietary restriction is essential?",
          options: [
            "A low-sodium diet",
            "A low-tyramine diet",
            "A gluten-free diet",
            "A low-carbohydrate diet"
          ],
          correct: 1,
          rationale: "MAOIs require strict avoidance of tyramine-containing foods (aged cheeses, cured meats, fermented products, draft beer) to prevent hypertensive crisis.",
          topic: "antidepressants"
        },
        {
          n: 17,
          stem: "A 78-year-old patient has been on amitriptyline 75 mg daily for chronic depression. The patient has had two recent falls and reports dry mouth and constipation. What is the most appropriate intervention per AGS Beers Criteria?",
          options: [
            "Continue amitriptyline at the current dose",
            "Reduce the amitriptyline dose",
            "Discontinue amitriptyline and switch to an SSRI",
            "Add a fall-prevention program only"
          ],
          correct: 2,
          rationale: "AGS Beers Criteria explicitly lists tertiary amine TCAs as potentially inappropriate in older adults due to anticholinergic burden, sedation, orthostasis, and fall risk. Switching to an SSRI is the appropriate intervention.",
          topic: "lifespan"
        },
        {
          n: 18,
          stem: "A patient asks about starting buspirone for anxiety on an as-needed basis. What should the PMHNP educate the patient about?",
          options: [
            "Buspirone is effective on a PRN basis within 30 minutes",
            "Buspirone requires 2–4 weeks of daily dosing for full effect and is not effective PRN",
            "Buspirone should only be taken at bedtime",
            "Buspirone works within hours when taken sublingually"
          ],
          correct: 1,
          rationale: "Buspirone requires 2–4 weeks of consistent daily dosing to reach therapeutic effect. It cannot be used as a PRN anxiolytic and has no acute anxiolytic effect.",
          topic: "anxiolytics"
        },
        {
          n: 19,
          stem: "Which neurotransmitter is most directly implicated in the motor symptoms of Parkinson's disease?",
          options: [
            "Serotonin",
            "GABA",
            "Dopamine",
            "Acetylcholine"
          ],
          correct: 2,
          rationale: "Parkinson's disease results from progressive loss of dopaminergic neurons in the substantia nigra. The dopamine deficit produces the classic motor symptoms (tremor, rigidity, bradykinesia).",
          topic: "neuropharm"
        },
        {
          n: 20,
          stem: "A patient on long-term clonazepam attempts an abrupt discontinuation and reports the following symptoms 24 hours later. Which symptoms are most consistent with benzodiazepine withdrawal?",
          options: [
            "Bradycardia and hypotension",
            "Anxiety and insomnia",
            "Hyperphagia and somnolence",
            "Diarrhea and lacrimation"
          ],
          correct: 1,
          rationale: "Anxiety, insomnia, irritability, and tremor are the most common rebound symptoms of benzodiazepine withdrawal. Severe withdrawal can include seizures and hallucinations.",
          topic: "deprescribing"
        },
        {
          n: 21,
          stem: "Which of the following is the most life-threatening manifestation of TCA overdose requiring immediate intervention?",
          options: [
            "Anticholinergic delirium",
            "Cardiac arrhythmias",
            "Urinary retention",
            "Hyperthermia"
          ],
          correct: 1,
          rationale: "TCAs block cardiac sodium channels, causing widened QRS complex and life-threatening ventricular arrhythmias. This is the leading cause of death in TCA overdose and requires immediate cardiac monitoring and sodium bicarbonate administration.",
          topic: "antidepressants"
        },
        {
          n: 22,
          stem: "A patient with GAD has failed two adequate SSRI trials and refuses benzodiazepines. What is the next first-line pharmacological option?",
          options: [
            "Hydroxyzine",
            "Venlafaxine",
            "Quetiapine",
            "Gabapentin"
          ],
          correct: 1,
          rationale: "After SSRI failure in GAD, SNRIs (venlafaxine, duloxetine) are the next first-line option. They have strong evidence for anxiety disorders.",
          topic: "anxiolytics"
        },
        {
          n: 23,
          stem: "A patient on venlafaxine 150 mg daily reports persistent nausea and diarrhea. The depression is well-controlled. What is the most appropriate initial intervention?",
          options: [
            "Discontinue venlafaxine",
            "Switch to fluoxetine",
            "Reduce the dose of venlafaxine",
            "Add an antiemetic"
          ],
          correct: 2,
          rationale: "GI side effects of SNRIs are dose-dependent. Reducing the dose often resolves the side effect while preserving therapeutic benefit. Switching agents should only follow if dose reduction fails.",
          topic: "antidepressants"
        },
        {
          n: 24,
          stem: "Which receptor is most strongly implicated in the weight gain and metabolic side effects seen with atypical antipsychotics?",
          options: [
            "Dopamine D2",
            "Serotonin 5-HT2C",
            "Histamine H1",
            "Alpha-1 adrenergic"
          ],
          correct: 1,
          rationale: "5-HT2C receptor antagonism is most strongly linked to weight gain and metabolic disturbance from SGAs (especially olanzapine and clozapine). H1 antagonism also contributes to sedation-related weight gain but 5-HT2C is the strongest metabolic driver.",
          topic: "antipsychotics"
        },
        {
          n: 25,
          stem: "Which medication class is contraindicated in patients taking an MAOI due to risk of severe blood pressure effects?",
          options: [
            "Statins",
            "Beta-blockers",
            "Proton pump inhibitors",
            "Loop diuretics"
          ],
          correct: 1,
          rationale: "Beta-blockers combined with MAOIs can cause dangerous hypertensive or hypotensive reactions and should be avoided or used with extreme caution.",
          topic: "interactions"
        },
        {
          n: 26,
          stem: "A patient newly started on fluoxetine reports increased jitteriness and anxiety. What is the most appropriate intervention?",
          options: [
            "Discontinue fluoxetine",
            "Switch to paroxetine",
            "Add a short-term benzodiazepine",
            "Add propranolol"
          ],
          correct: 2,
          rationale: "SSRI-induced activation/jitteriness is common in the first 1–2 weeks. A short-term benzodiazepine bridge addresses this until the SSRI takes effect, allowing the patient to continue treatment.",
          topic: "antidepressants"
        },
        {
          n: 27,
          stem: "Which neurotransmitter is the primary target of benzodiazepines and most sleep medications?",
          options: [
            "Serotonin",
            "GABA",
            "Norepinephrine",
            "Histamine"
          ],
          correct: 1,
          rationale: "GABA is the primary inhibitory neurotransmitter. Benzodiazepines, z-drugs, and barbiturates all enhance GABA-A receptor activity to produce sedation, anxiolysis, and anticonvulsant effects.",
          topic: "neuropharm"
        },
        {
          n: 28,
          stem: "Which of the following best describes a clinical advantage of duloxetine over SSRIs?",
          options: [
            "It has fewer drug interactions",
            "It is specifically indicated for chronic pain",
            "It has no sexual side effects",
            "It does not require titration"
          ],
          correct: 1,
          rationale: "Duloxetine is FDA-approved for diabetic peripheral neuropathy, fibromyalgia, and chronic musculoskeletal pain — making it uniquely useful in patients with comorbid pain and depression/anxiety.",
          topic: "antidepressants"
        },
        {
          n: 29,
          stem: "Excess activity of which neurotransmitter pathway is most associated with the positive symptoms of schizophrenia?",
          options: [
            "Mesolimbic dopamine",
            "Mesocortical glutamate",
            "Nigrostriatal acetylcholine",
            "Tuberoinfundibular serotonin"
          ],
          correct: 0,
          rationale: "The mesolimbic dopamine pathway is implicated in positive symptoms (hallucinations, delusions). Antipsychotic medications work primarily by blocking D2 receptors in this pathway.",
          topic: "neuropharm"
        },
        {
          n: 30,
          stem: "Which TCA is associated with the least weight gain and is sometimes preferred when weight is a concern?",
          options: [
            "Amitriptyline",
            "Imipramine",
            "Nortriptyline",
            "Doxepin"
          ],
          correct: 2,
          rationale: "Nortriptyline is associated with the least weight gain among TCAs and is generally better tolerated than tertiary amines (amitriptyline, imipramine, doxepin).",
          topic: "antidepressants"
        },
        {
          n: 31,
          stem: "A patient reports difficulty both falling asleep and staying asleep. Which medication best targets both?",
          options: [
            "Zolpidem",
            "Zaleplon",
            "Eszopiclone",
            "Ramelteon"
          ],
          correct: 2,
          rationale: "Eszopiclone has a 6-hour half-life and is effective for both sleep onset and sleep maintenance. Zolpidem (2–3 hours) and zaleplon (1 hour) primarily address sleep onset.",
          topic: "anxiolytics"
        },
        {
          n: 32,
          stem: "A patient on long-term lithium reports progressive polyuria and polydipsia. What is the most likely cause?",
          options: [
            "Hyperparathyroidism",
            "Nephrogenic diabetes insipidus",
            "SIADH",
            "Diabetes mellitus"
          ],
          correct: 1,
          rationale: "Lithium-induced nephrogenic diabetes insipidus is a well-known long-term complication causing polyuria and compensatory polydipsia. It results from lithium's effect on collecting duct ADH responsiveness.",
          topic: "mood-stabilizers"
        },
        {
          n: 33,
          stem: "A patient on venlafaxine reports new-onset night sweats that are disrupting sleep. The depression is well-controlled. What is the most appropriate intervention?",
          options: [
            "Discontinue venlafaxine",
            "Reduce the dose of venlafaxine",
            "Add hydrochlorothiazide",
            "Add a sleep aid"
          ],
          correct: 1,
          rationale: "Night sweats and excessive sweating are dose-dependent SNRI side effects. Dose reduction is the first management step before changing the medication.",
          topic: "antidepressants"
        },
        {
          n: 34,
          stem: "A patient with MDD and severe insomnia is being considered for mirtazapine. What is an expected benefit?",
          options: [
            "Improved sleep",
            "Weight loss",
            "Increased energy",
            "Decreased appetite"
          ],
          correct: 0,
          rationale: "Mirtazapine's potent H1 antihistamine blockade causes sedation and is therapeutically useful for patients with comorbid insomnia and depression. It also stimulates appetite (useful in low weight).",
          topic: "antidepressants"
        },
        {
          n: 35,
          stem: "Benzodiazepines exert their pharmacologic effect through which mechanism?",
          options: [
            "Direct GABA agonism at GABA-A receptors",
            "Positive allosteric modulation at GABA-A receptors",
            "Inhibition of GABA reuptake",
            "Antagonism of glutamate at NMDA receptors"
          ],
          correct: 1,
          rationale: "Benzodiazepines are positive allosteric modulators at GABA-A receptors — they enhance the effect of endogenous GABA binding, increasing chloride influx and neuronal hyperpolarization.",
          topic: "neuropharm"
        },
        {
          n: 36,
          stem: "Deficiency of which neurotransmitter is associated with narcolepsy?",
          options: [
            "Serotonin",
            "Orexin (hypocretin)",
            "GABA",
            "Acetylcholine"
          ],
          correct: 1,
          rationale: "Orexin (hypocretin) is the primary wakefulness-promoting neurotransmitter. Its deficiency — typically from autoimmune destruction of hypothalamic orexin neurons — causes narcolepsy with cataplexy.",
          topic: "neuropharm"
        },
        {
          n: 37,
          stem: "Which side effect is most characteristic of ketamine when used for treatment-resistant depression?",
          options: [
            "Anticholinergic symptoms",
            "Sexual dysfunction",
            "Dissociation",
            "Orthostatic hypotension"
          ],
          correct: 2,
          rationale: "Ketamine is an NMDA receptor antagonist, and its hallmark side effect is dissociation/perceptual disturbances. This typically resolves within 1–2 hours after infusion.",
          topic: "antidepressants"
        },
        {
          n: 38,
          stem: "A patient on valproate reports fatigue, weight gain, and hair thinning. Which laboratory test should the PMHNP order first?",
          options: [
            "Comprehensive metabolic panel",
            "Thyroid function tests",
            "Lipid panel",
            "Vitamin B12 level"
          ],
          correct: 1,
          rationale: "Valproate can cause hypothyroidism. The triad of fatigue, weight gain, and hair changes is suggestive — checking TSH and free T4 is the appropriate first step.",
          topic: "mood-stabilizers"
        },
        {
          n: 39,
          stem: "Which antidepressant should be avoided in a patient with a history of alcohol use disorder and active drinking?",
          options: [
            "Sertraline",
            "Mirtazapine",
            "Bupropion",
            "Venlafaxine"
          ],
          correct: 2,
          rationale: "Bupropion lowers the seizure threshold and is particularly risky in patients with active alcohol use due to alcohol withdrawal seizure potential. APA guidelines caution against its use in this population.",
          topic: "antidepressants"
        },
        {
          n: 40,
          stem: "A patient on a benzodiazepine taper reports increased anxiety and tremor at the current step. What is the most appropriate action?",
          options: [
            "Continue the taper as planned",
            "Hold the current dose and stabilize before further tapering",
            "Discontinue the benzodiazepine immediately",
            "Increase the dose back to baseline"
          ],
          correct: 1,
          rationale: "When withdrawal symptoms emerge during a benzodiazepine taper, the standard practice is to hold at the current dose until symptoms stabilize, then resume tapering at a slower rate.",
          topic: "deprescribing"
        },
        {
          n: 41,
          stem: "A patient with MDD has failed two SSRI trials and complains primarily of severe insomnia. Which antidepressant would be most appropriate?",
          options: [
            "Bupropion",
            "Mirtazapine",
            "Fluoxetine",
            "Desvenlafaxine"
          ],
          correct: 1,
          rationale: "Mirtazapine treats both MDD and insomnia via H1 blockade. It is an excellent choice when sleep disturbance is the primary residual symptom after SSRI failure.",
          topic: "antidepressants"
        },
        {
          n: 42,
          stem: "Which medication provides both antidepressant effect and improved sleep continuity?",
          options: [
            "Bupropion",
            "Mirtazapine",
            "Fluoxetine",
            "Venlafaxine"
          ],
          correct: 1,
          rationale: "Mirtazapine's strong H1 antihistamine activity produces sedation that improves both sleep onset and maintenance, making it ideal for depressed patients with significant insomnia.",
          topic: "antidepressants"
        },
        {
          n: 43,
          stem: "Deficiency of which neurotransmitter is the primary neurochemical deficit in Alzheimer's disease?",
          options: [
            "Dopamine",
            "Norepinephrine",
            "Acetylcholine",
            "GABA"
          ],
          correct: 2,
          rationale: "The cholinergic hypothesis of Alzheimer's centers on degeneration of cholinergic neurons in the basal forebrain. Cholinesterase inhibitors (donepezil, rivastigmine, galantamine) work by augmenting remaining acetylcholine.",
          topic: "cognitive"
        },
        {
          n: 44,
          stem: "A patient on bupropion reports bothersome dry mouth. What is the most appropriate initial intervention?",
          options: [
            "Discontinue bupropion",
            "Switch to mirtazapine",
            "Advise chewing sugarless gum and increasing fluid intake",
            "Add pilocarpine"
          ],
          correct: 2,
          rationale: "Bupropion-induced dry mouth is common and typically mild. Conservative measures — sugarless gum, hydration — are first-line before medication changes.",
          topic: "antidepressants"
        },
        {
          n: 45,
          stem: "A patient on lithium has a serum level of 1.6 mEq/L drawn 12 hours post-dose. The patient reports nausea, coarse tremor, and mild confusion. What is the most appropriate action?",
          options: [
            "Continue current dose and recheck in 1 week",
            "Increase fluid intake only",
            "Discontinue lithium immediately and notify the provider",
            "Reduce the dose and recheck in 24 hours"
          ],
          correct: 2,
          rationale: "A lithium level of 1.6 mEq/L is above the therapeutic range (0.6–1.2) with clinical signs of toxicity (coarse tremor, GI symptoms, confusion). Immediate discontinuation is required to prevent progression to severe toxicity.",
          topic: "mood-stabilizers"
        },
        {
          n: 46,
          stem: "Which neurotransmitter plays a key role in both pain modulation and sleep-wake regulation?",
          options: [
            "Serotonin",
            "Glutamate",
            "Acetylcholine",
            "Dopamine"
          ],
          correct: 0,
          rationale: "Serotonin is centrally involved in both descending pain modulation and circadian/sleep-wake regulation. This dual role explains why SSRIs/SNRIs are useful for both depression and chronic pain syndromes.",
          topic: "neuropharm"
        },
        {
          n: 47,
          stem: "A 72-year-old patient on citalopram develops confusion and weakness. Labs reveal serum sodium of 128 mEq/L. What is the most appropriate action?",
          options: [
            "Restrict fluids and continue citalopram",
            "Discontinue citalopram",
            "Add furosemide",
            "Reassure the patient and recheck in 1 week"
          ],
          correct: 1,
          rationale: "SSRI-induced hyponatremia (via SIADH) is most common in older adults. Discontinuation of the offending agent is the appropriate response, along with treatment of the hyponatremia.",
          topic: "lifespan"
        },
        {
          n: 48,
          stem: "A patient newly started on fluoxetine reports unusually vivid dreams. The patient is sleeping well otherwise. What is the most appropriate response?",
          options: [
            "Switch to a different SSRI",
            "Reassure the patient that vivid dreams are a benign side effect",
            "Add melatonin",
            "Reduce the fluoxetine dose"
          ],
          correct: 1,
          rationale: "Vivid dreams are a known, benign side effect of SSRIs. No medication change is needed if sleep is otherwise adequate; reassurance is appropriate.",
          topic: "antidepressants"
        },
        {
          n: 49,
          stem: "Which migraine medication is absolutely contraindicated in patients on MAOIs?",
          options: [
            "Acetaminophen",
            "Triptans",
            "Naproxen",
            "Ergotamine"
          ],
          correct: 1,
          rationale: "Triptans (sumatriptan, rizatriptan, etc.) are 5-HT1B/1D agonists and combined with MAOIs carry a high risk of serotonin syndrome. The combination is contraindicated.",
          topic: "interactions"
        },
        {
          n: 50,
          stem: "Which insomnia medication is preferred for a patient who reports persistent next-day grogginess with prior sleep aids?",
          options: [
            "Diphenhydramine",
            "Zolpidem ER",
            "Ramelteon",
            "Temazepam"
          ],
          correct: 2,
          rationale: "Ramelteon is a melatonin receptor agonist with no next-day sedation and no abuse potential. It is the safest choice for a patient sensitive to residual sedation.",
          topic: "anxiolytics"
        },
        {
          n: 51,
          stem: "Through which ion channel do benzodiazepines exert their primary therapeutic effect?",
          options: [
            "Sodium channels",
            "Potassium channels",
            "Chloride channels",
            "Calcium channels"
          ],
          correct: 2,
          rationale: "Benzodiazepines enhance GABA-A receptor function, which is a ligand-gated chloride channel. Increased chloride influx hyperpolarizes the neuron, producing inhibition.",
          topic: "neuropharm"
        },
        {
          n: 52,
          stem: "A patient on phenelzine needs to be switched to sertraline. What is the appropriate transition?",
          options: [
            "Discontinue phenelzine and start sertraline the next day",
            "Cross-taper over 1 week",
            "Gradually taper off phenelzine and wait 14 days before starting sertraline",
            "Start sertraline first, then taper phenelzine"
          ],
          correct: 2,
          rationale: "A mandatory 14-day washout is required after MAOI discontinuation before starting any serotonergic agent. This prevents potentially fatal serotonin syndrome.",
          topic: "interactions"
        },
        {
          n: 53,
          stem: "A 75-year-old patient on nortriptyline 50 mg daily for chronic pain reports increasing dry mouth, constipation, and dizziness on standing. What is the most appropriate action?",
          options: [
            "Increase nortriptyline for better pain control",
            "Continue nortriptyline and treat side effects",
            "Discontinue nortriptyline and consider non-pharmacologic pain management",
            "Add benztropine for anticholinergic side effects"
          ],
          correct: 2,
          rationale: "All TCAs are listed on the AGS Beers Criteria as potentially inappropriate in older adults. The patient is exhibiting anticholinergic and orthostatic side effects — discontinuation and non-pharmacologic management is appropriate.",
          topic: "lifespan"
        },
        {
          n: 54,
          stem: "A patient presents to the ED after a TCA overdose with widened QRS complex on ECG. What is the most appropriate immediate intervention?",
          options: [
            "Administer flumazenil",
            "Administer sodium bicarbonate IV",
            "Administer activated charcoal only",
            "Administer naloxone"
          ],
          correct: 1,
          rationale: "Sodium bicarbonate is the antidote for TCA-induced cardiotoxicity. It narrows the QRS, treats acidosis, and reduces free TCA via alkalinization and protein binding.",
          topic: "antidepressants"
        },
        {
          n: 55,
          stem: "Which medication is sometimes used adjunctively in PTSD when an SSRI has provided only partial response to intrusive symptoms and nightmares?",
          options: [
            "Quetiapine",
            "Lithium",
            "Buspirone",
            "Bupropion"
          ],
          correct: 0,
          rationale: "Quetiapine has evidence as a PTSD augmentation strategy for residual intrusive symptoms, nightmares, and hyperarousal. Prazosin is also commonly used specifically for nightmares.",
          topic: "antipsychotics"
        },
        {
          n: 56,
          stem: "A patient on phenelzine ingests aged cheese and presents with severe occipital headache and blood pressure of 210/130. What is the most appropriate immediate intervention?",
          options: [
            "Administer labetalol IV",
            "Administer phentolamine IV",
            "Administer nifedipine sublingually",
            "Administer clonidine PO"
          ],
          correct: 1,
          rationale: "Phentolamine, an alpha-adrenergic blocker, is the treatment of choice for MAOI-induced hypertensive crisis. It directly counteracts the catecholamine surge.",
          topic: "interactions"
        },
        {
          n: 57,
          stem: "What is the primary clinical concern during a benzodiazepine taper?",
          options: [
            "Hepatotoxicity",
            "Withdrawal symptoms and rebound anxiety",
            "Weight gain",
            "Sexual dysfunction"
          ],
          correct: 1,
          rationale: "Withdrawal symptoms (anxiety, insomnia, tremor, seizures in severe cases) and rebound anxiety are the primary concerns. Tapers must be slow and individualized.",
          topic: "deprescribing"
        },
        {
          n: 58,
          stem: "Which neurotransmitter pathway is most central to the reward circuitry implicated in substance use disorders?",
          options: [
            "Mesocortical glutamate",
            "Nigrostriatal acetylcholine",
            "Mesolimbic dopamine",
            "Tuberoinfundibular serotonin"
          ],
          correct: 2,
          rationale: "The mesolimbic dopamine pathway (ventral tegmental area to nucleus accumbens) is the core reward circuit. All addictive substances ultimately increase dopamine release in this pathway.",
          topic: "sud"
        },
        {
          n: 59,
          stem: "A patient with depression and severe GI sensitivity has been unable to tolerate any SSRI or SNRI due to nausea. Which antidepressant has the lowest GI side effect burden?",
          options: [
            "Vortioxetine",
            "Mirtazapine",
            "Bupropion",
            "Duloxetine"
          ],
          correct: 1,
          rationale: "Mirtazapine has minimal serotonergic GI activity and is often well-tolerated by patients who cannot tolerate SSRIs/SNRIs due to nausea. Its appetite-stimulating effect also opposes the typical GI side effects.",
          topic: "antidepressants"
        },
        {
          n: 60,
          stem: "Which brain region is the primary site of SSRI action for mood regulation?",
          options: [
            "Cerebellum",
            "Prefrontal cortex and limbic system",
            "Basal ganglia",
            "Brainstem"
          ],
          correct: 1,
          rationale: "SSRIs increase serotonin availability in prefrontal cortex and limbic structures (amygdala, hippocampus) that regulate mood and emotional processing. Downstream neuroplastic changes in these regions explain the delayed antidepressant effect.",
          topic: "neuropharm"
        },
        {
          n: 61,
          stem: "A patient on phenelzine asks about taking St. John's Wort for additional mood support. What should the PMHNP advise?",
          options: [
            "It is safe and may augment the antidepressant effect",
            "It may cause serotonin syndrome",
            "It is safe only at low doses",
            "It is safe but may reduce phenelzine effectiveness"
          ],
          correct: 1,
          rationale: "St. John's Wort has serotonergic activity. Combined with an MAOI, it can precipitate serotonin syndrome. The combination should be strictly avoided.",
          topic: "interactions"
        },
        {
          n: 62,
          stem: "A patient on phenelzine reports dizziness and lightheadedness, especially when standing. Blood pressure is 95/60. What is the most likely cause?",
          options: [
            "Hypertensive crisis",
            "Anticholinergic toxicity",
            "Orthostatic hypotension from MAOI",
            "Cardiac arrhythmia"
          ],
          correct: 2,
          rationale: "MAOIs commonly cause orthostatic hypotension, particularly in older adults. Patient education and slow position changes are important. Combining with other hypotensive medications increases risk.",
          topic: "antidepressants"
        },
        {
          n: 63,
          stem: "Which is the single most effective strategy to improve medication adherence according to APA guidelines?",
          options: [
            "Detailed written information",
            "Simplifying the dosing regimen (once-daily when possible)",
            "Pharmacist monthly call check-ins",
            "Family supervision"
          ],
          correct: 1,
          rationale: "Simplification — especially moving to once-daily dosing — is consistently identified as the highest-yield adherence intervention. Complex regimens are the single biggest barrier to adherence.",
          topic: "adherence"
        },
        {
          n: 64,
          stem: "A patient on carbamazepine presents with confusion, ataxia, and unsteady gait. Sodium is 126 mEq/L. What is the most likely cause?",
          options: [
            "Carbamazepine toxicity from drug level",
            "Hyponatremia from SIADH",
            "Cerebellar stroke",
            "Vitamin B12 deficiency"
          ],
          correct: 1,
          rationale: "Carbamazepine commonly causes SIADH leading to hyponatremia. Symptoms of confusion, ataxia, and gait disturbance are classic for moderate hyponatremia. Sodium monitoring is essential with carbamazepine.",
          topic: "mood-stabilizers"
        },
        {
          n: 65,
          stem: "Which antidepressant is most likely to elevate blood pressure and should be used cautiously in hypertensive patients?",
          options: [
            "Sertraline",
            "Mirtazapine",
            "Venlafaxine",
            "Bupropion"
          ],
          correct: 2,
          rationale: "Venlafaxine causes dose-dependent BP elevation, particularly above 150 mg/day. Pre-existing hypertension should be controlled before initiation, and BP monitored during titration.",
          topic: "antidepressants"
        },
        {
          n: 66,
          stem: "A patient with MDD has failed three adequate antidepressant trials. What is the next evidence-based pharmacological strategy?",
          options: [
            "Switch to another SSRI",
            "Augment with a mood stabilizer or atypical antipsychotic",
            "Refer for outpatient psychotherapy alone",
            "Stop all medications and reassess in 3 months"
          ],
          correct: 1,
          rationale: "For treatment-resistant depression, augmentation with lithium, atypical antipsychotics (aripiprazole, quetiapine), or T3 thyroid hormone is supported by APA guidelines. ECT is also an option for severe cases.",
          topic: "antidepressants"
        },
        {
          n: 67,
          stem: "Which medication is most appropriate for shift-work sleep disorder where circadian rhythm regulation is the primary issue?",
          options: [
            "Diazepam",
            "Trazodone",
            "Melatonin",
            "Zolpidem"
          ],
          correct: 2,
          rationale: "Melatonin directly targets circadian rhythm regulation and is the preferred agent for shift-work and jet-lag-related sleep disorders. Hypnotics like zolpidem only treat the symptom of insomnia.",
          topic: "anxiolytics"
        },
        {
          n: 68,
          stem: "Which TCA is most commonly used for neuropathic pain?",
          options: [
            "Amitriptyline",
            "Clomipramine",
            "Desipramine",
            "Doxepin"
          ],
          correct: 0,
          rationale: "Amitriptyline has the strongest evidence base for neuropathic pain conditions (diabetic neuropathy, post-herpetic neuralgia, fibromyalgia). Low doses (10–50 mg) are typically effective for pain.",
          topic: "antidepressants"
        },
        {
          n: 69,
          stem: "A patient on duloxetine 30 mg daily for diabetic neuropathy and MDD reports good mood improvement but persistent pain. What is the next step?",
          options: [
            "Add gabapentin",
            "Switch to venlafaxine",
            "Increase the dose of duloxetine",
            "Add an opioid analgesic"
          ],
          correct: 2,
          rationale: "Duloxetine's analgesic effect is dose-dependent and typically requires 60 mg or higher. Dose optimization is the appropriate next step before adding additional agents.",
          topic: "antidepressants"
        },
        {
          n: 70,
          stem: "Which medication is FDA-approved for both MDD and diabetic peripheral neuropathy?",
          options: [
            "Sertraline",
            "Venlafaxine",
            "Duloxetine",
            "Mirtazapine"
          ],
          correct: 2,
          rationale: "Duloxetine is FDA-approved for MDD, GAD, diabetic peripheral neuropathy, fibromyalgia, and chronic musculoskeletal pain — making it uniquely useful in patients with comorbid pain and depression.",
          topic: "antidepressants"
        },
        {
          n: 71,
          stem: "Which neurotransmitter is NOT a primary player in the descending pain modulatory pathway?",
          options: [
            "Serotonin",
            "Norepinephrine",
            "Endogenous opioids",
            "Acetylcholine"
          ],
          correct: 3,
          rationale: "The descending pain modulatory system is driven primarily by serotonin, norepinephrine, and endogenous opioids. Acetylcholine is not a primary player, which is why SNRIs (not anticholinergics) are effective for chronic pain.",
          topic: "neuropharm"
        },
        {
          n: 72,
          stem: "Which brain structure is most critical for new memory formation and is severely damaged in Alzheimer's disease?",
          options: [
            "Cerebellum",
            "Hippocampus",
            "Thalamus",
            "Basal ganglia"
          ],
          correct: 1,
          rationale: "The hippocampus is essential for consolidation of new declarative memories. It is one of the earliest and most severely affected regions in Alzheimer's disease, explaining the prominent short-term memory loss.",
          topic: "cognitive"
        },
        {
          n: 73,
          stem: "A 28-year-old woman on tranylcypromine for treatment-resistant depression discovers she is pregnant. What is the most appropriate management?",
          options: [
            "Continue tranylcypromine through pregnancy",
            "Discontinue tranylcypromine abruptly",
            "Discontinue tranylcypromine after appropriate washout and consider safer alternatives",
            "Reduce the dose by 50%"
          ],
          correct: 2,
          rationale: "MAOIs are generally contraindicated in pregnancy due to teratogenicity and maternal hypertensive risk. Discontinuation (with appropriate taper) and switching to a safer agent like sertraline is appropriate.",
          topic: "lifespan"
        },
        {
          n: 74,
          stem: "A patient on escitalopram 20 mg daily reports persistent mild headaches. The depression is well-controlled. What is the most appropriate intervention?",
          options: [
            "Discontinue escitalopram",
            "Add a triptan",
            "Reduce the dose and reassess in 2–4 days",
            "Switch to fluoxetine"
          ],
          correct: 2,
          rationale: "SSRI-induced headache is often dose-dependent and self-limited. Reducing the dose while monitoring response is appropriate before changing medications.",
          topic: "antidepressants"
        },
        {
          n: 75,
          stem: "A patient on phenelzine is scheduled for elective surgery in 4 weeks. What is the appropriate perioperative plan?",
          options: [
            "Continue phenelzine through surgery",
            "Reduce dose by 50% one week before surgery",
            "Discontinue phenelzine at least 2 weeks before surgery",
            "Switch to an SSRI 1 week before surgery"
          ],
          correct: 2,
          rationale: "MAOIs must be discontinued at least 14 days before elective surgery to prevent dangerous interactions with anesthetics, particularly meperidine and sympathomimetics used during anesthesia.",
          topic: "interactions"
        },
        {
          n: 76,
          stem: "A patient on sertraline has gained 20 pounds over 6 months. The depression is well-controlled. What is the most appropriate next step?",
          options: [
            "Add metformin",
            "Discontinue sertraline and start CBT",
            "Switch to bupropion",
            "Switch to paroxetine"
          ],
          correct: 2,
          rationale: "Bupropion is weight-neutral to weight-reducing and is the preferred switch when SSRI-induced weight gain becomes clinically significant. Paroxetine would likely cause more weight gain.",
          topic: "antidepressants"
        },
        {
          n: 77,
          stem: "Through which ion channel mechanism do some antipsychotic medications affect neuronal excitability?",
          options: [
            "Sodium channels",
            "Potassium channels",
            "Calcium channels",
            "Chloride channels"
          ],
          correct: 0,
          rationale: "Some antipsychotics, particularly phenothiazines, have membrane-stabilizing effects through sodium channel modulation, which contributes to both their therapeutic effects and side effects.",
          topic: "neuropharm"
        },
        {
          n: 78,
          stem: "A patient reports difficulty maintaining sleep despite no trouble falling asleep. Which medication is specifically designed for sleep maintenance?",
          options: [
            "Zolpidem (immediate release)",
            "Zaleplon",
            "Suvorexant",
            "Ramelteon"
          ],
          correct: 2,
          rationale: "Suvorexant is an orexin receptor antagonist FDA-approved for sleep maintenance. It is particularly useful in patients who have no trouble falling asleep but cannot stay asleep.",
          topic: "anxiolytics"
        },
        {
          n: 79,
          stem: "Which neurotransmitter is primarily associated with attention and cognitive function and is the main target of ADHD pharmacotherapy?",
          options: [
            "Serotonin",
            "Dopamine",
            "GABA",
            "Acetylcholine"
          ],
          correct: 1,
          rationale: "Dopamine — particularly in the prefrontal cortex — is central to attention, working memory, and executive function. Stimulants increase dopamine availability, which is why they are effective for ADHD.",
          topic: "adhd"
        },
        {
          n: 80,
          stem: "A patient on phenelzine consumes aged cheese and red wine at a dinner party. What is the most likely complication?",
          options: [
            "Hypertensive crisis",
            "Serotonin syndrome",
            "Hypotensive crisis",
            "Anticholinergic toxicity"
          ],
          correct: 0,
          rationale: "Tyramine-rich foods combined with MAOIs cause hypertensive crisis. Tyramine — normally degraded by MAO in the gut — accumulates and triggers a catecholamine surge, producing severe hypertension.",
          topic: "interactions"
        },
        {
          n: 81,
          stem: "Which medication should be used with extreme caution in a patient taking an MAOI due to potentiation of its pressor effect?",
          options: [
            "Acetaminophen",
            "Epinephrine",
            "Ibuprofen",
            "Loratadine"
          ],
          correct: 1,
          rationale: "MAOIs potentiate the pressor effects of epinephrine and other sympathomimetics, which can produce severe hypertension. Local anesthetics containing epinephrine should be used with caution.",
          topic: "interactions"
        },
        {
          n: 82,
          stem: "Which neurotransmitter is most directly targeted by antidepressant medications for mood regulation?",
          options: [
            "GABA",
            "Serotonin",
            "Acetylcholine",
            "Histamine"
          ],
          correct: 1,
          rationale: "Serotonin is the primary neurotransmitter target of most antidepressant medications. SSRIs, SNRIs, TCAs, and MAOIs all increase serotonin availability through different mechanisms.",
          topic: "neuropharm"
        },
        {
          n: 83,
          stem: "A 72-year-old patient on amitriptyline reports urinary retention, severe constipation, and dry mouth. What is the most likely cause?",
          options: [
            "Anticholinergic effects of the TCA",
            "Serotonin syndrome",
            "Lithium toxicity",
            "Withdrawal from a previous medication"
          ],
          correct: 0,
          rationale: "TCAs have strong anticholinergic activity. The classic anticholinergic toxidrome (dry mouth, urinary retention, constipation, blurred vision, confusion) is particularly problematic in older adults.",
          topic: "antidepressants"
        },
        {
          n: 84,
          stem: "A patient with MDD has failed three SSRIs sequentially. What is the next recommended step per APA guidelines?",
          options: [
            "Try a fourth SSRI",
            "Switch to an SNRI",
            "Switch directly to ECT",
            "Stop medication and use only psychotherapy"
          ],
          correct: 1,
          rationale: "After multiple SSRI failures, switching to a different class — typically an SNRI — is the next evidence-based step. Other options include bupropion, mirtazapine, or augmentation.",
          topic: "antidepressants"
        },
        {
          n: 85,
          stem: "Which medication is considered first-line for both MDD and PTSD per APA guidelines?",
          options: [
            "Sertraline",
            "Bupropion",
            "Mirtazapine",
            "Phenelzine"
          ],
          correct: 0,
          rationale: "Sertraline is FDA-approved for both MDD and PTSD and is consistently a first-line option for both conditions per APA guidelines. Paroxetine is also FDA-approved for PTSD.",
          topic: "antidepressants"
        },
        {
          n: 86,
          stem: "Which is the most common side effect of TCAs at therapeutic doses?",
          options: [
            "Weight loss",
            "Sedation",
            "Hyperactivity",
            "Diarrhea"
          ],
          correct: 1,
          rationale: "Sedation is the most common TCA side effect, driven by strong H1 antihistamine activity (especially in tertiary amines). This explains why TCAs are typically dosed at bedtime.",
          topic: "antidepressants"
        },
        {
          n: 87,
          stem: "A patient on carbamazepine for bipolar disorder reports dizziness and blurred vision. What is the most appropriate first action?",
          options: [
            "Discontinue carbamazepine immediately",
            "Check serum carbamazepine level",
            "Add antihistamine for symptom management",
            "Increase the dose"
          ],
          correct: 1,
          rationale: "Dizziness and visual disturbances suggest carbamazepine toxicity. The first step is to check the serum level (therapeutic range 4–12 mcg/mL). Discontinuation may be needed but should be based on the level and clinical picture.",
          topic: "mood-stabilizers"
        },
        {
          n: 88,
          stem: "Which mechanism best describes lithium's primary mood-stabilizing action?",
          options: [
            "GABA enhancement",
            "Inhibition of inositol monophosphatase",
            "Dopamine receptor antagonism",
            "Serotonin reuptake inhibition"
          ],
          correct: 1,
          rationale: "Lithium's primary mood-stabilizing mechanism involves inhibition of inositol monophosphatase and inositol depletion, along with GSK-3 inhibition. These actions modulate intracellular signaling cascades.",
          topic: "mood-stabilizers"
        },
        {
          n: 89,
          stem: "Which benzodiazepine has the longest half-life and is therefore preferred for taper conversion?",
          options: [
            "Alprazolam",
            "Lorazepam",
            "Oxazepam",
            "Diazepam"
          ],
          correct: 3,
          rationale: "Diazepam has the longest half-life (20–70 hours, with active metabolites extending it further). This makes it ideal for converting from shorter-acting benzodiazepines before tapering, as it produces smoother withdrawal.",
          topic: "anxiolytics"
        },
        {
          n: 90,
          stem: "A patient on valproate for bipolar disorder has gained 25 pounds over a year. The mood is stable. What is the most appropriate switch?",
          options: [
            "Switch to lithium",
            "Switch to lamotrigine",
            "Switch to carbamazepine",
            "Switch to risperidone"
          ],
          correct: 1,
          rationale: "Lamotrigine is essentially weight-neutral, making it the best switch when weight gain on valproate becomes problematic. Lithium also causes weight gain; carbamazepine is less effective for maintenance.",
          topic: "mood-stabilizers"
        },
        {
          n: 91,
          stem: "What is the recommended comprehensive approach to cognitive impairment in mild neurocognitive disorder?",
          options: [
            "Cholinesterase inhibitors only",
            "Cognitive assessments, psychotherapy, lifestyle modification, and cognitive-enhancing strategies",
            "Memantine only",
            "Watchful waiting only"
          ],
          correct: 1,
          rationale: "APA guidelines recommend a multimodal approach including formal cognitive assessment, psychotherapy, cognitive training, lifestyle interventions, and pharmacotherapy when appropriate. Single-modality treatment is rarely sufficient.",
          topic: "cognitive"
        },
        {
          n: 92,
          stem: "Which side effect is most likely to require monitoring in a patient on duloxetine with cardiovascular risk factors?",
          options: [
            "QTc prolongation",
            "Hypertension",
            "Bradycardia",
            "Heart block"
          ],
          correct: 1,
          rationale: "Duloxetine, like other SNRIs, can elevate blood pressure. BP monitoring is essential, particularly in patients with existing hypertension or cardiovascular risk.",
          topic: "antidepressants"
        },
        {
          n: 93,
          stem: "Lithium's effect on which ion channel contributes to its mood-stabilizing properties?",
          options: [
            "Calcium channels",
            "Potassium channels",
            "Sodium channels",
            "Chloride channels"
          ],
          correct: 2,
          rationale: "Lithium modulates sodium channel conductance and substitutes for sodium in some cellular processes. This contributes to its narrow therapeutic index and to drug interactions with sodium-affecting medications (diuretics, NSAIDs, ACE inhibitors).",
          topic: "mood-stabilizers"
        },
        {
          n: 94,
          stem: "A patient on an SSRI reports significant side effects but insists on continuing the medication because it has helped their depression. Which ethical principle is most relevant?",
          options: [
            "Beneficence",
            "Non-maleficence",
            "Autonomy",
            "Justice"
          ],
          correct: 2,
          rationale: "Autonomy — the patient's right to make informed decisions about their own treatment — is the central principle when a competent patient chooses to continue treatment despite side effects, after being properly informed.",
          topic: "legal-ethical"
        },
        {
          n: 95,
          stem: "A stable bipolar patient on lithium tells the PMHNP they want to stop the medication because of stigma at work. What is the most appropriate response?",
          options: [
            "Immediately discontinue lithium per patient request",
            "Refuse to discontinue and refer to a higher level of care",
            "Educate the patient on the risks of discontinuation and explore ways to manage stigma",
            "Switch to a discreet long-acting injectable"
          ],
          correct: 2,
          rationale: "This response balances autonomy (acknowledging the patient's concerns) with beneficence (providing information about risks) and fidelity (maintaining the therapeutic relationship). Collaborative problem-solving is the appropriate approach.",
          topic: "adherence"
        },
        {
          n: 96,
          stem: "A patient on lithium has a serum level of 1.6 mEq/L. The patient is mildly symptomatic with tremor and nausea. What is the most appropriate action?",
          options: [
            "Continue current dose and recheck in 2 weeks",
            "Decrease the dose or hold the medication and recheck the level",
            "Add hydrochlorothiazide",
            "Switch to valproate immediately"
          ],
          correct: 1,
          rationale: "1.6 mEq/L is above the therapeutic range (0.6–1.2). With symptoms, dose reduction or holding the medication and rechecking the level is appropriate to prevent progression to severe toxicity.",
          topic: "mood-stabilizers"
        },
        {
          n: 97,
          stem: "A patient on quetiapine for schizophrenia has gained 35 pounds over 8 months. What is the most appropriate intervention?",
          options: [
            "Continue quetiapine and add a weight-loss medication",
            "Switch to a different antipsychotic with lower weight-gain risk",
            "Reduce the dose by 50%",
            "Discontinue all antipsychotic therapy"
          ],
          correct: 1,
          rationale: "Substantial weight gain on quetiapine warrants switching to a metabolically safer SGA (e.g., aripiprazole, ziprasidone, lurasidone). Continuing quetiapine with weight-loss medications addresses symptoms but not the cause.",
          topic: "antipsychotics"
        },
        {
          n: 98,
          stem: "Which counseling point about lamotrigine is most appropriately reassuring to a patient with bipolar II who is concerned about weight?",
          options: [
            "Lamotrigine commonly causes weight gain similar to valproate",
            "Lamotrigine is weight-neutral",
            "Lamotrigine causes significant weight loss",
            "Lamotrigine causes weight gain only in the first month"
          ],
          correct: 1,
          rationale: "Lamotrigine is one of the few mood stabilizers that is essentially weight-neutral, making it a good option for patients who are concerned about weight gain or who have experienced it on other mood stabilizers.",
          topic: "mood-stabilizers"
        },
        {
          n: 99,
          stem: "A patient on methadone maintenance therapy reports increasing sedation and difficulty staying awake during the day. What is the most appropriate management?",
          options: [
            "Add modafinil",
            "Increase the methadone dose",
            "Decrease the methadone dose",
            "Switch to buprenorphine"
          ],
          correct: 2,
          rationale: "Sedation indicates the methadone dose may be excessive. The appropriate first step is dose reduction. Adding a stimulant or switching to buprenorphine would not address the underlying problem of overdosing.",
          topic: "sud"
        },
        {
          n: 100,
          stem: "A patient on clozapine presents with fever and sore throat. What is the most urgent action?",
          options: [
            "Reassure the patient and treat symptomatically",
            "Suspect agranulocytosis and order an immediate CBC with differential",
            "Discontinue clozapine immediately without further testing",
            "Order a chest X-ray"
          ],
          correct: 1,
          rationale: "Fever and sore throat in a clozapine patient must always trigger immediate suspicion of agranulocytosis. An emergency CBC with differential is mandatory. This is the cardinal teaching point for clozapine monitoring.",
          topic: "antipsychotics"
        },
      ]
    },

    // ──────────────────────────────────────────────────────────────
    // FINAL PRACTICE EXAM — Placeholder (Coming Soon)
    // ──────────────────────────────────────────────────────────────
    final: {
      id: "final",
      title: "Final Practice Exam",
      subtitle: "Weeks 6–11 content — antipsychotics, mood stabilizers, SUD, lifespan, ethics",
      totalQuestions: 100,
      timeLimit: 90,
      passingScore: 75,
      available: false,
      comingSoonNote: "Final exam questions are pending verification. This module will be populated once the source material is confirmed for accuracy.",
      questions: []
    }
  }
};
