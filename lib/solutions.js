// Page-level content for the three solution pages.
// Source: RELSYM_Website_Structure_Content_Outline.docx (sections 4 & 5) and RELSYM_Website.pptx.
// The slide-by-slide detail lives in lib/chapters.json.

export const SOLUTIONS = {
  fabs: {
    hero: {
      eyebrow: 'SOLUTIONS / FABS',
      variant: 'fabs',
      image: '/images/hero-fab.svg',
      imageAlt: 'Illustration of a silicon wafer and semiconductor fabrication process',
      imageLabel: 'PROCESS / WAFER',
      imageCaption: 'FAB SOLUTIONS',
      title: 'Extract more insight from semiconductor reliability data',
      text: 'Physics-based reliability analysis for technology pathfinding, process development and production monitoring.',
    },
    sections: [
      {
        type: 'list',
        eyebrow: 'THE PROBLEM',
        title: 'Fab teams generate large amounts of reliability data, but conventional analysis can struggle with:',
        items: [
          'Measurement artifacts',
          'Stress and recovery effects',
          'Multiple overlapping degradation mechanisms',
          'Correlation between process changes and reliability behavior',
          'Slow feedback between reliability characterization and process development',
        ],
      },
      {
        type: 'cards',
        eyebrow: 'WHERE IT APPLIES',
        title: 'Pathfinding. Development. Production monitoring.',
        items: [
          { tag: 'Relevant technology: MCAT', h: 'Technology Pathfinding', sub: 'Make reliability visible earlier.', p: 'Use MOS capacitor and early-device data to screen process alternatives and understand degradation before committing to extensive transistor development.' },
          { tag: 'Relevant technology: BAT / HCAT / OSSAT', h: 'Technology Development', sub: 'Separate mechanisms. Find physical causes. Accelerate learning.', p: 'Analyze BTI, HCD and off-state degradation; correct measurement effects; and connect reliability behavior to process changes.' },
          { tag: 'Production', h: 'Production Monitoring', sub: 'Turn reliability monitoring into process feedback.', p: 'Detect drift, identify sub-mechanism changes and help isolate the process source of reliability excursions.' },
        ],
      },
      {
        type: 'list',
        eyebrow: 'BENEFITS',
        title: 'What fab teams gain',
        items: [
          'Faster technology learning cycles',
          'Better root-cause insight',
          'Higher value from existing reliability measurements',
          'Improved PDK / device-aging models',
          'More targeted testing',
          'Faster process feedback',
        ],
      },
    ],
    cta: { title: 'Bring us a reliability dataset or engineering problem.' },
  },

  fabless: {
    hero: {
      eyebrow: 'SOLUTIONS / FABLESS',
      variant: 'fabless',
      image: '/images/hero-fabless.svg',
      imageAlt: 'Illustration of a processor with circuit traces and aging signals',
      imageLabel: 'CIRCUIT / AGING',
      imageCaption: 'FABLESS SOLUTIONS',
      title: 'Circuit aging that follows real chip workloads',
      text: 'RELSYM connects physics-based device aging with real activity, voltage and temperature history to predict circuit aging more realistically.',
    },
    sections: [
      {
        type: 'list',
        eyebrow: 'CARAT',
        title: 'CARAT – Circuit Aging Reliability Analysis Tool',
        lead: 'CARAT connects calibrated device-aging physics to circuit performance under real operating histories.',
        items: [
          'Physics-based transistor aging',
          'BTI + HCD + off-state degradation',
          'Actual activity / history awareness',
          'Stress and recovery',
          'DVFS / turbo-throttle profiles',
          'Multiple aged device parameters',
        ],
      },
      {
        type: 'cards',
        eyebrow: 'USE CASES',
        title: 'Three ways design teams use RELSYM',
        items: [
          { tag: 'Use Case 1', h: 'Mission-Profile Aging', sub: '', p: 'Model actual activity rather than reducing complex workloads to an effective duty cycle.' },
          { tag: 'Use Case 2', h: 'Custom & AMS Reliability', sub: '', p: 'Analyze SRAM, PLLs, SerDes, sense amplifiers, memory periphery and other high-value custom blocks.' },
          { tag: 'Use Case 3', h: 'Functional Timing Reliability', sub: '', p: 'Apply detailed aging analysis selectively to critical paths and blocks rather than using one blanket aging assumption everywhere.' },
        ],
      },
      {
        type: 'list',
        eyebrow: 'VALUE',
        title: 'What design teams gain',
        items: [
          'More realistic aging prediction',
          'More targeted guardbands',
          'Better PPA decisions',
          'Lower field-reliability risk',
          'Potential to reclaim PPA lost to excessive guardband',
        ],
      },
      {
        type: 'flow',
        eyebrow: 'FITS EXISTING EDA FLOWS',
        title: 'Reliability intelligence on top of the flow you already use',
        lead: 'RELSYM adds reliability intelligence to existing semiconductor design flows. It does not replace the customer’s EDA stack.',
        cols: [
          { h: 'Inputs', items: ['Foundry / PDK aging data', 'SPICE / gate netlists', 'Mission-profile vectors'] },
          { h: 'RELSYM', alt: true, items: ['CARAT', 'Device-aging models', 'History-aware analysis'] },
          { h: 'Outputs', items: ['Aged parameters', 'Delay / performance degradation', 'Reliability-margin insight'] },
          { h: 'Works alongside', items: ['Foundry PDK', 'SPICE / custom design', 'STA / timing', 'DFR / aging sensors'] },
        ],
      },
    ],
    cta: { title: 'Benchmark RELSYM on one critical block or reliability question.' },
  },

  dtco: {
    hero: {
      eyebrow: 'SOLUTIONS / DTCO',
      variant: 'dtco',
      image: '/images/hero-dtco.svg',
      imageAlt: 'Illustration of transistor layers connected to circuit-level design decisions',
      imageLabel: 'DEVICE / DESIGN',
      imageCaption: 'DTCO SOLUTIONS',
      title: 'Bring reliability into design technology co-optimization',
      text: 'From TCAD aging to circuit aging: evaluate PPAR before silicon.',
    },
    sections: [],
    cta: {
      title: 'Benchmark RELSYM on one open technology decision, before silicon.',
      text: 'Use TCAD and early device data the team already owns.',
    },
  },
};
