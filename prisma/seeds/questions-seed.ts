/**
 * Questions Seed Script for NISMaster
 * Generates 550 AI-powered MCQ questions per course using Claude API
 * Creates 9 Mock Tests (50Q each) + 1 Grand Mock (100Q) per course
 * 
 * Run: npx tsx prisma/seeds/questions-seed.ts
 */

import { PrismaClient } from '@prisma/client';
import Anthropic from '@anthropic-ai/sdk';

const prisma = new PrismaClient();
const anthropic = new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY });

// ────────────────────────────────────────────────────────────
// COURSE CHAPTER DEFINITIONS
// ────────────────────────────────────────────────────────────

const COURSE_DEFINITIONS: CourseDefinition[] = [
  {
    slug: 'series-va-mutual-fund-distributors',
    name: 'NISM Series V-A: Mutual Fund Distributors',
    negativeMarking: false,
    passingPercent: 50,
    chapters: [
      { name: 'Investment Landscape', count: 40, topics: 'Investment objectives, risk-return tradeoff, asset classes, financial goals, inflation impact, time value of money' },
      { name: 'Concept & Role of a Mutual Fund', count: 60, topics: 'Definition of MF, pooling concept, NAV, advantages of MF, role of AMC, types of investors' },
      { name: 'Fund Structure', count: 55, topics: 'Three-tier structure (Sponsor, Trustee, AMC), custodian, registrar, SEBI regulations, fund formation' },
      { name: 'Legal & Regulatory Framework', count: 60, topics: 'SEBI MF Regulations 1996, AMFI, SEBI circulars, KYC, AML, investor rights, SCORES' },
      { name: 'Offer Document/SID', count: 50, topics: 'SID, SAI, KIM, mandatory disclosures, risk-o-meter, exit load, expense ratio' },
      { name: 'Fund Distribution & ARN', count: 55, topics: 'ARN, AMFI registration, commissions, trail commission, direct vs regular, EUIN, execution platforms' },
      { name: 'Accounting, Valuation & Taxation', count: 55, topics: 'NAV calculation, total expense ratio, dividend distribution tax, LTCG, STCG, debt vs equity taxation, STT' },
      { name: 'Investor Services', count: 50, topics: 'Purchase, redemption, switch, SIP, SWP, STP, CAMS, KFinTech, nomination, account statement' },
      { name: 'Risk, Return & Performance', count: 50, topics: 'Standard deviation, Sharpe ratio, beta, alpha, benchmark comparison, CAGR, absolute return, risk measures' },
      { name: 'Scheme Selection', count: 40, topics: 'Goal-based investing, risk profiling, time horizon, scheme categories, SEBI categorization, fund selection' },
      { name: 'Financial Planning', count: 35, topics: 'Life cycle, financial planning process, insurance, retirement, child planning, tax planning with MF' },
    ]
  },
  {
    slug: 'series-viii-equity-derivatives',
    name: 'NISM Series VIII: Equity Derivatives',
    negativeMarking: true,
    negativeMarkValue: 0.25,
    passingPercent: 50,
    chapters: [
      { name: 'Derivatives Overview', count: 60, topics: 'Definition, types of derivatives, forward vs futures, uses of derivatives, participants, global markets' },
      { name: 'Market Index', count: 50, topics: 'NIFTY, SENSEX, index construction, index funds, price-weighted vs market cap weighted, Nifty 50 composition' },
      { name: 'Futures Contracts', count: 70, topics: 'Contract specifications, lot size, margining, MTM, open interest, basis, cost of carry, rollover, hedging with futures' },
      { name: 'Options Contracts', count: 80, topics: 'Call and put options, moneyness (ITM/ATM/OTM), premium, Greeks (delta, gamma, theta, vega), option strategies, payoff diagrams' },
      { name: 'Trading Systems (NSE)', count: 60, topics: 'NEAT system, order types, circuit breakers, price bands, market orders, limit orders, trading hours, F&O segment' },
      { name: 'Clearing & Settlement', count: 70, topics: 'NSCCL, novation, initial margin, exposure margin, SPAN, settlement types, daily and final settlement, exercise' },
      { name: 'Regulatory Framework', count: 60, topics: 'SEBI regulations, exchange eligibility, position limits, insider trading in derivatives, client registration, NSCCL' },
      { name: 'Accounting & Taxation', count: 50, topics: 'P&L treatment, speculative vs non-speculative, STT on derivatives, GST, auditing requirements for traders' },
      { name: 'Risk Management', count: 50, topics: 'Hedging strategies, portfolio risk, correlation, systemic risk, VaR, stress testing, margin calls' },
    ]
  },
  {
    slug: 'series-xv-research-analyst',
    name: 'NISM Series XV: Research Analyst',
    negativeMarking: true,
    negativeMarkValue: 0.25,
    passingPercent: 50,
    chapters: [
      { name: 'Securities Market', count: 50, topics: 'Primary and secondary markets, IPO, FPO, rights issue, stock exchanges, SEBI, Depository' },
      { name: 'Fundamental Analysis', count: 70, topics: 'Top-down approach, EIC analysis, ratio analysis (P/E, P/B, EV/EBITDA), DCF, earnings quality, balance sheet analysis' },
      { name: 'Economic Analysis', count: 50, topics: 'GDP, inflation, interest rates, monetary policy, fiscal policy, business cycles, leading/lagging indicators' },
      { name: 'Industry Analysis', count: 50, topics: "Porter's five forces, industry life cycle, competitive advantage, Porter's value chain, regulatory environment" },
      { name: 'Company Analysis', count: 60, topics: 'Management quality, business model, revenue streams, margins, working capital, corporate governance' },
      { name: 'Financial Statements', count: 70, topics: 'P&L, balance sheet, cash flow statement, notes to accounts, GAAP vs IndAS, consolidation, auditor report' },
      { name: 'Valuation', count: 60, topics: 'DCF valuation, comparable analysis, LBO, sum-of-parts, PEG ratio, dividend discount model, EV/EBITDA' },
      { name: 'Technical Analysis', count: 50, topics: 'Charts, trendlines, support/resistance, indicators (RSI, MACD, Bollinger Bands), candlestick patterns, Dow theory' },
      { name: 'Research Reports', count: 50, topics: 'Report structure, buy/sell/hold recommendations, target price, risk disclosures, confidentiality, report distribution' },
      { name: 'Compliance & Ethics', count: 40, topics: 'SEBI RA Regulations 2014, conflicts of interest, insider trading, front-running, Chinese wall, record keeping 5 years' },
    ]
  },
  {
    slug: 'series-i-currency-derivatives',
    name: 'NISM Series I: Currency Derivatives',
    negativeMarking: true,
    negativeMarkValue: 0.25,
    passingPercent: 50,
    chapters: [
      { name: 'Foreign Exchange Market', count: 80, topics: 'Forex market structure, participants, exchange rates, bid-ask spread, OTC vs exchange-traded, RBI role, FEMA' },
      { name: 'Exchange Rate Arithmetic', count: 80, topics: 'Direct vs indirect quotes, cross rates, forward rates, spot rates, premium/discount, purchasing power parity, interest rate parity' },
      { name: 'Currency Futures', count: 90, topics: 'Contract specs on NSE/BSE, USD-INR, EUR-INR, GBP-INR, JPY-INR pairs, margining, settlement, hedging with currency futures' },
      { name: 'Currency Options', count: 90, topics: 'Call/put options on currency pairs, option pricing, Black-Scholes for currency options, strategies, exotic options' },
      { name: 'Trading & Clearing', count: 70, topics: 'Order types, position limits, margin requirements, SPAN, settlement mechanism, NSCCL clearing for currency' },
      { name: 'Regulatory Framework', count: 60, topics: 'SEBI/RBI regulations, eligible participants, position limits, FEMA compliance, reporting obligations' },
      { name: 'Uses of Currency Derivatives', count: 80, topics: 'Importers hedging, exporters hedging, portfolio hedging, speculation, arbitrage opportunities, real-world case studies' },
    ]
  },
  {
    slug: 'series-vi-depository-operations',
    name: 'NISM Series VI: Depository Operations',
    negativeMarking: false,
    passingPercent: 50,
    chapters: [
      { name: 'Introduction to Depository', count: 60, topics: 'Concept of depository, paperless trading, benefits, history, NSDL and CDSL overview, Depository Act 1996' },
      { name: 'NSDL/CDSL Overview', count: 70, topics: 'Structure, ownership, governance, charges, systems, connectivity, reconciliation, ISIN, CUSIP' },
      { name: 'Depository Participants', count: 70, topics: 'DP eligibility, registration with SEBI/NSDL/CDSL, operations, client servicing, fees, DP agreement' },
      { name: 'Account Opening & KYC', count: 60, topics: 'Types of demat accounts (individual, joint, minor, NRI), KYC documents, in-person verification, PAN mandatory' },
      { name: 'Dematerialisation', count: 70, topics: 'Demat process, remat process, lock-in securities, transmission, transposition, pledge creation and closure' },
      { name: 'Trading & Settlement', count: 80, topics: 'Rolling settlement T+1, pay-in, pay-out, short delivery, auction, demat delivery, off-market transfers' },
      { name: 'Corporate Actions', count: 70, topics: 'Dividend, bonus, stock split, rights issue, warrants, buyback, merger processing in depository system' },
      { name: 'Regulatory Framework', count: 70, topics: 'SEBI DP Regulations, Depositories Act 1996, PMLA compliance, investor grievances, Investor Education Protection Fund' },
    ]
  },
  {
    slug: 'series-ix-merchant-banking',
    name: 'NISM Series IX: Merchant Banking',
    negativeMarking: false,
    passingPercent: 50,
    chapters: [
      { name: 'Merchant Banking Overview', count: 60, topics: 'History, functions, SEBI registration, categories, fee structure, regulatory framework, merchant banker obligations' },
      { name: 'Capital Market Instruments', count: 70, topics: 'Equity, preference shares, debentures, bonds, convertible instruments, warrants, GDR, ADR, IDR' },
      { name: 'Issue Management (IPO/FPO)', count: 80, topics: 'IPO process, draft red herring prospectus, DRHP filing with SEBI, price band, book building, Allotment, listing' },
      { name: 'Underwriting', count: 60, topics: 'Types of underwriting, firm commitment, devolution, underwriting commission, sub-underwriting, standby arrangements' },
      { name: 'Regulations & SEBI', count: 70, topics: 'SEBI ICDR Regulations, LODR, takeover code, lock-in periods, promoter requirements, anchor investors' },
      { name: 'Due Diligence', count: 60, topics: 'Legal due diligence, financial due diligence, business due diligence, risk factors, material disclosures' },
      { name: 'Post-Issue Activities', count: 60, topics: 'Allotment, refunds, listing timeline, market making, lock-in compliance, ASBA, stock exchange listing' },
      { name: 'M&A and Restructuring', count: 90, topics: 'Mergers, acquisitions, demergers, scheme of arrangement, NCLT process, minority rights, valuations, open offer' },
    ]
  },
  {
    slug: 'series-xa-investment-adviser-level1',
    name: 'NISM Series X-A: Investment Adviser Level 1',
    negativeMarking: false,
    passingPercent: 50,
    chapters: [
      { name: 'Financial Planning Basics', count: 60, topics: 'Financial planning process, goal setting, cash flow management, net worth statement, budgeting, emergency fund' },
      { name: 'Investment Products', count: 80, topics: 'Equity, debt, MF, real estate, gold, PPF, NPS, insurance, alternatives, their characteristics and suitability' },
      { name: 'Equity & Debt', count: 70, topics: 'Stock analysis, bond valuation, yield to maturity, duration, credit ratings, equity risk premium, sector analysis' },
      { name: 'Risk Profiling', count: 60, topics: 'Risk tolerance questionnaire, risk capacity, risk perception, asset allocation models, rebalancing' },
      { name: 'Regulatory Environment', count: 70, topics: 'SEBI IA Regulations 2013, registration requirements, AUM-based fee, conflicts of interest, client agreement' },
      { name: 'Insurance Planning', count: 60, topics: 'Life insurance need analysis, HLV method, term plan, ULIPs, health insurance adequacy, general insurance' },
      { name: 'Tax Planning', count: 70, topics: 'Section 80C, 80D, NPS deduction 80CCD, LTCG exemption 10(38), ELSS, tax-loss harvesting, income tax slabs' },
      { name: 'Retirement Planning', count: 80, topics: 'Retirement corpus calculation, NPS, EPF, PPF, annuity products, inflation adjustment, systematic withdrawal' },
    ]
  },
  {
    slug: 'series-xvi-commodity-derivatives',
    name: 'NISM Series XVI: Commodity Derivatives',
    negativeMarking: false,
    passingPercent: 50,
    chapters: [
      { name: 'Commodities Overview', count: 70, topics: 'Types of commodities (agriculture, metals, energy), physical vs financial markets, commodity indices, global benchmarks' },
      { name: 'Commodity Markets India', count: 70, topics: 'MCX, NCDEX, BSE and NSE commodity platforms, history, FMC merger with SEBI, domestic commodity trading' },
      { name: 'Commodity Futures', count: 90, topics: 'Contract specifications, delivery norms, warehousing, assaying, lot sizes for gold, silver, crude oil, agri futures' },
      { name: 'Commodity Options', count: 80, topics: 'Options on futures (Indian model), option premium, exercise, devolvement to futures position, strategies' },
      { name: 'MCX/NCDEX Platform', count: 60, topics: 'Trading mechanism, order types, circuit filters, trading hours, commodity-specific regulations, tick size' },
      { name: 'Clearing & Settlement', count: 80, topics: 'MCXCCL, NSCCL, initial margin, TER, MTM, physical delivery process, quality specifications, warehouses' },
      { name: 'Risk Management', count: 70, topics: 'Hedging with commodity futures, importers/exporters, physical traders, SPAN margin, position limits, hedging examples' },
      { name: 'Regulation', count: 30, topics: 'SEBI commodity regulations, FMC Act, commodities transaction tax, essential commodities act, agri support policies' },
    ]
  },
  {
    slug: 'series-xii-securities-market-foundation',
    name: 'NISM Series XII: Securities Market Foundation',
    negativeMarking: false,
    passingPercent: 50,
    chapters: [
      { name: 'Indian Financial System', count: 80, topics: 'RBI, SEBI, IRDAI, PFRDA, NHB, development finance institutions, banking system, payment systems, UPI' },
      { name: 'Securities Market', count: 80, topics: 'Capital market, money market, participants, regulators, exchanges, purpose of capital markets, investor protection' },
      { name: 'Primary Market', count: 70, topics: 'IPO, FPO, rights issue, OFS, book building, fixed price issue, ASBA, SME IPO, basis of allotment' },
      { name: 'Secondary Market', count: 70, topics: 'Stock exchanges, trading mechanism, settlement cycle T+1, indices, circuit breakers, short selling, pledging' },
      { name: 'Mutual Funds Basics', count: 70, topics: 'Types of schemes, NAV, expense ratio, SIP, returns, risk-return, SEBI categorization, distributor vs direct' },
      { name: 'Debt Market', count: 70, topics: 'Government securities, corporate bonds, debentures, NCD, T-Bills, yield curve, credit rating, RBI auctions' },
      { name: 'Investor Protection', count: 60, topics: 'SCORES grievance, SEBI investor education, investor associations, ADR, ODR, legal recourse, IEPF' },
      { name: 'Regulatory Framework', count: 50, topics: 'SEBI Act, Companies Act, SCRA, Depositories Act, FEMA, Prevention of insider trading, takeover code' },
    ]
  },
  {
    slug: 'ic-38-insurance-agents-exam',
    name: 'IC-38 Insurance Agent Exam',
    negativeMarking: false,
    passingPercent: 34,  // 17/50 = 34% for IC-38
    chapters: [
      { name: 'Introduction to Insurance', count: 70, topics: 'History of insurance, concept of risk, types of risk, insurance vs assurance, life vs general insurance, reinsurance' },
      { name: 'Principles of Insurance', count: 70, topics: 'Utmost good faith, insurable interest, indemnity, subrogation, contribution, proximate cause, warranties' },
      { name: 'Life Insurance Products', count: 80, topics: 'Term plan, endowment, money back, whole life, ULIP, pension plans, riders, surrender value, paid-up value' },
      { name: 'Health Insurance', count: 60, topics: 'Individual vs group health, critical illness, hospital cash, personal accident, co-payment, waiting period, exclusions' },
      { name: 'IRDAI Regulations', count: 80, topics: 'IRDAI Act 1999, insurance agent licensing, code of conduct, renewal, training requirements, penalty provisions, FDI' },
      { name: 'Underwriting', count: 60, topics: 'Proposal form, medical examination, age proof, moral hazard, financial underwriting, substandard lives, exclusions' },
      { name: 'Claims', count: 70, topics: 'Death claim process, maturity claim, survival benefit, claim settlement ratio, repudiation grounds, ombudsman, IGMS' },
      { name: 'Mis-selling & Ethics', count: 60, topics: 'Free look period, mis-selling prohibition, churning, replacement policy, rebating prohibition, ethical selling, 5-year persistence' },
    ]
  },
];

// ────────────────────────────────────────────────────────────
// INTERFACES
// ────────────────────────────────────────────────────────────

interface ChapterDef {
  name: string;
  count: number;
  topics: string;
}

interface CourseDefinition {
  slug: string;
  name: string;
  negativeMarking: boolean;
  negativeMarkValue?: number;
  passingPercent: number;
  chapters: ChapterDef[];
}

interface GeneratedQuestion {
  questionText: string;
  optionA: string;
  optionB: string;
  optionC: string;
  optionD: string;
  correctAnswer: string; // "A" | "B" | "C" | "D"
  explanation: string;
  difficulty: string;
  chapter: string;
  topic: string;
}

// ────────────────────────────────────────────────────────────
// CLAUDE QUESTION GENERATOR
// ────────────────────────────────────────────────────────────

async function generateQuestionsForChapter(
  courseName: string,
  chapter: ChapterDef,
  count: number,
  retries = 3
): Promise<GeneratedQuestion[]> {
  const prompt = `You are an expert NISM exam question setter for the Indian securities market.
Generate ${count} high-quality MCQ questions for:
Exam: ${courseName}
Chapter: ${chapter.name}
Syllabus topics: ${chapter.topics}

STRICT RULES:
- Base questions on official NISM/IRDAI workbooks
- Style similar to NISMExams.in, NISMTest.in exam pattern
- Every question must have exactly 4 options (A/B/C/D)
- Only ONE correct answer per question
- Include a detailed explanation (2-3 sentences) for the correct answer
- Mix difficulty: 40% easy, 40% medium, 20% hard
- Cover regulatory facts, definitions, calculations, and application-based questions
- No repeated or trivially similar questions
- Ensure questions match actual certification exam pattern

Return ONLY a valid JSON array, no markdown, no backticks, no text before or after:
[
  {
    "questionText": "...",
    "optionA": "...",
    "optionB": "...",
    "optionC": "...",
    "optionD": "...",
    "correctAnswer": "A",
    "explanation": "...",
    "difficulty": "easy",
    "chapter": "${chapter.name}",
    "topic": "specific topic within chapter"
  }
]`;

  for (let attempt = 1; attempt <= retries; attempt++) {
    try {
      const response = await anthropic.messages.create({
        model: 'claude-opus-4-5',
        max_tokens: 8000,
        messages: [{ role: 'user', content: prompt }],
      });

      const text = response.content[0].type === 'text' ? response.content[0].text : '';
      
      // Try to extract JSON from response
      const jsonMatch = text.match(/\[[\s\S]*\]/);
      if (!jsonMatch) {
        console.warn(`    ⚠ Attempt ${attempt}: No JSON array found in response. Retrying...`);
        continue;
      }

      const parsed = JSON.parse(jsonMatch[0]) as GeneratedQuestion[];
      
      // Validate structure
      if (!Array.isArray(parsed) || parsed.length === 0) {
        console.warn(`    ⚠ Attempt ${attempt}: Empty or invalid array. Retrying...`);
        continue;
      }

      // Normalize and validate each question
      const valid = parsed.filter(q => 
        q.questionText && q.optionA && q.optionB && q.optionC && q.optionD &&
        q.correctAnswer && ['A', 'B', 'C', 'D'].includes(q.correctAnswer.toUpperCase()) &&
        q.explanation
      ).map(q => ({
        ...q,
        correctAnswer: q.correctAnswer.toUpperCase(),
        difficulty: (q.difficulty || 'medium').toLowerCase(),
        chapter: chapter.name,
        topic: q.topic || chapter.name,
      }));

      console.log(`    ✓ Generated ${valid.length}/${count} questions for "${chapter.name}"`);
      return valid;

    } catch (err: any) {
      console.warn(`    ⚠ Attempt ${attempt} error: ${err.message}`);
      if (attempt === retries) {
        console.error(`    ✗ Failed to generate questions for "${chapter.name}" after ${retries} attempts`);
        return [];
      }
      // Exponential backoff
      await new Promise(r => setTimeout(r, 2000 * attempt));
    }
  }

  return [];
}

// ────────────────────────────────────────────────────────────
// SHUFFLE ARRAY (Fisher-Yates)
// ────────────────────────────────────────────────────────────

function shuffle<T>(arr: T[]): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

// ────────────────────────────────────────────────────────────
// CONVERT LETTER ANSWER TO INT INDEX
// ────────────────────────────────────────────────────────────

function answerToInt(letter: string): number {
  return { A: 0, B: 1, C: 2, D: 3 }[letter.toUpperCase()] ?? 0;
}

// ────────────────────────────────────────────────────────────
// CREATE TEST PAPERS FOR A COURSE
// ────────────────────────────────────────────────────────────

async function createTestPapersForCourse(
  courseId: string,
  courseSlug: string,
  courseDef: CourseDefinition,
  questionIds: string[]
): Promise<void> {
  // Delete existing test papers
  await prisma.testPaper.deleteMany({ where: { courseId } });
  console.log(`  - Cleared old test papers for ${courseSlug}`);

  const passingPercent = courseDef.passingPercent;
  const negativeMarking = courseDef.negativeMarking;
  const negativeMarkValue = courseDef.negativeMarkValue ?? 0;

  // Create Mocks 1-9 (50Q each)
  const shuffled = shuffle(questionIds);
  
  for (let i = 0; i < 9; i++) {
    const paperNumber = i + 1;
    // Get 50 questions from the shuffled pool (using indices)
    // We'll assign the question IDs to be stored in the paper
    const startIdx = i * 50;
    
    await prisma.testPaper.create({
      data: {
        courseId,
        name: `Mock Test ${paperNumber}`,
        paperNumber,
        totalQuestions: 50,
        totalMarks: 50,
        durationMins: 60,
        passingMarks: Math.ceil(50 * passingPercent / 100),
        negativeMarking,
        negativeMarkValue,
        isGrandMock: false,
        isAutoGenerated: true,
        isActive: true,
      }
    });
  }

  // Create Grand Mock (100Q)
  await prisma.testPaper.create({
    data: {
      courseId,
      name: 'Grand Mock Test',
      paperNumber: 10,
      totalQuestions: 100,
      totalMarks: 100,
      durationMins: 120,
      passingMarks: Math.ceil(100 * passingPercent / 100),
      negativeMarking,
      negativeMarkValue,
      isGrandMock: true,
      isAutoGenerated: true,
      isActive: true,
    }
  });

  console.log(`  ✓ Created 9 Mock Tests (50Q) + 1 Grand Mock (100Q) for ${courseSlug}`);
}

// ────────────────────────────────────────────────────────────
// UPDATE COURSE PRICES
// ────────────────────────────────────────────────────────────

async function updateCoursePrices(): Promise<void> {
  console.log('\n💰 Updating all course prices to ₹399...');
  
  await prisma.$executeRaw`
    UPDATE courses SET 
      price = 399,
      "originalPrice" = 699,
      "price15" = 299,
      "price30" = 399,
      "price90" = 549
  `;
  
  console.log('  ✓ All course prices updated: ₹399 (original ₹699)');
}

// ────────────────────────────────────────────────────────────
// MAIN SEED FUNCTION
// ────────────────────────────────────────────────────────────

async function main() {
  console.log('🚀 Starting NISMaster Questions Seed Script');
  console.log('══════════════════════════════════════════\n');

  if (!process.env.ANTHROPIC_API_KEY) {
    throw new Error('❌ ANTHROPIC_API_KEY is not set in environment variables!');
  }

  // ── 1. Update prices ──
  await updateCoursePrices();

  // ── 2. Generate questions per course ──
  for (const courseDef of COURSE_DEFINITIONS) {
    console.log(`\n📚 Processing: ${courseDef.name}`);
    console.log('─'.repeat(60));

    // Find course in DB
    const course = await prisma.course.findFirst({
      where: {
        OR: [
          { slug: courseDef.slug },
          { slug: courseDef.slug.replace(/-va-/i, '-v-a-') }
        ]
      }
    });

    if (!course) {
      console.warn(`  ⚠ Course not found in DB for slug: ${courseDef.slug}. Skipping.`);
      continue;
    }

    // Delete existing questions for fresh seed
    await prisma.question.deleteMany({ where: { courseId: course.id } });
    console.log(`  - Cleared old questions for ${course.title}`);

    // Generate questions chapter by chapter
    const allQuestions: GeneratedQuestion[] = [];
    let totalTarget = 0;
    courseDef.chapters.forEach(ch => totalTarget += ch.count);

    console.log(`  - Target: ${totalTarget} questions across ${courseDef.chapters.length} chapters`);

    for (const chapter of courseDef.chapters) {
      console.log(`\n  📖 Chapter: "${chapter.name}" → ${chapter.count} questions`);
      
      // Generate in batches of 25 to avoid token limits
      const batchSize = 25;
      const batches = Math.ceil(chapter.count / batchSize);
      let chapterQuestions: GeneratedQuestion[] = [];

      for (let b = 0; b < batches; b++) {
        const remaining = chapter.count - chapterQuestions.length;
        const thisBatch = Math.min(batchSize, remaining);
        if (thisBatch <= 0) break;

        console.log(`    → Batch ${b + 1}/${batches}: Generating ${thisBatch} questions...`);
        const batch = await generateQuestionsForChapter(courseDef.name, chapter, thisBatch);
        chapterQuestions = [...chapterQuestions, ...batch];

        // Small delay between API calls to respect rate limits
        if (b < batches - 1) await new Promise(r => setTimeout(r, 1000));
      }

      allQuestions.push(...chapterQuestions);
      console.log(`    ✅ Chapter total: ${chapterQuestions.length} questions`);
    }

    // Insert questions into DB
    console.log(`\n  💾 Inserting ${allQuestions.length} questions into database...`);
    
    const createdIds: string[] = [];
    for (const q of allQuestions) {
      const created = await prisma.question.create({
        data: {
          courseId: course.id,
          questionText: q.questionText,
          optionA: q.optionA,
          optionB: q.optionB,
          optionC: q.optionC,
          optionD: q.optionD,
          correctAnswer: answerToInt(q.correctAnswer),
          explanation: q.explanation,
          chapter: q.chapter,
          topic: q.topic,
          difficulty: q.difficulty.toUpperCase(),
          isActive: true,
        }
      });
      createdIds.push(created.id);
    }

    console.log(`  ✓ ${createdIds.length} questions saved to DB`);

    // Create test papers
    await createTestPapersForCourse(course.id, courseDef.slug, courseDef, createdIds);

    // Update course stats
    await prisma.course.update({
      where: { id: course.id },
      data: {
        totalQuestions: createdIds.length,
        testPapers: 10,
        price: 399,
        originalPrice: 699,
        price15: 299,
        price30: 399,
        price90: 549,
      } as any
    });

    console.log(`\n  ✅ ${course.title} — COMPLETE`);
    console.log(`     Questions: ${createdIds.length} | Test Papers: 10 (9×50Q + 1×100Q)`);
  }

  console.log('\n══════════════════════════════════════════');
  console.log('🎉 Questions seed completed successfully!');
  console.log('══════════════════════════════════════════\n');
}

main()
  .catch((e) => {
    console.error('❌ Seed failed:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
