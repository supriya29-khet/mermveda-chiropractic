import {
  Stethoscope,
  Settings,
  HandMetal,
  TrendingUp,
  Activity,
  Sparkles,
  ShieldCheck,
} from "lucide-react";

/* ================= BODY REGIONS ================= */

export const bodyRegions = [
  {
    id: "neck",
    name: "Neck & Cervical Spine",
    problem:
      "Prolonged screen usage, forward-head posture, and chronic stress overload the cervical spine.",
    approach:
      "We restore cervical alignment, reduce nerve irritation, and normalize muscle balance.",
    benefits: [
      "Reduced neck pain & stiffness",
      "Relief from tension headaches",
      "Improved posture & mobility",
    ],
  },
  {
    id: "lower-back",
    name: "Lower Back & Lumbar Spine",
    problem:
      "Disc degeneration, prolonged sitting, and improper lifting stress the lumbar spine.",
    approach:
      "Targeted decompression and controlled mobilization reduce disc pressure.",
    benefits: [
      "Reduced disc compression",
      "Improved spinal flexibility",
      "Long-term pain management",
    ],
  },
  {
    id: "knee",
    name: "Knee Joint",
    problem:
      "Wear-and-tear, ligament strain, and muscular imbalance affect knee stability.",
    approach:
      "Joint mobilization with muscle re-education restores functional movement.",
    benefits: [
      "Improved joint movement",
      "Reduced inflammation",
      "Better walking comfort",
    ],
  },
  {
    id: "shoulder",
    name: "Shoulder Complex",
    problem:
      "Repetitive strain and postural imbalance restrict shoulder mechanics.",
    approach:
      "Soft tissue therapy and mobilization restore natural shoulder motion.",
    benefits: [
      "Improved range of motion",
      "Reduced stiffness",
      "Better upper-body function",
    ],
  },
];

/* ================= HEALING STEPS ================= */

export const steps = [
  {
    number: "01",
    title: "Clinical Evaluation",
    description:
      "Postural analysis, movement screening, and neurological assessment to identify root causes.",
    icon: Stethoscope,
  },
  {
    number: "02",
    title: "Decompression Therapy",
    description:
      "Non-surgical decompression techniques to relieve nerve and disc pressure.",
    icon: Settings,
  },
  {
    number: "03",
    title: "Manual Precision Care",
    description:
      "Hands-on joint alignment and soft tissue techniques for biomechanical correction.",
    icon: HandMetal,
  },
  {
    number: "04",
    title: "Rehabilitation Phase",
    description:
      "Strengthening, stability training, and movement retraining for long-term results.",
    icon: TrendingUp,
  },
];

/* ================= TECHNOLOGIES ================= */

export const technologies = [
  {
    name: "Spinal Decompression System",
    icon: Activity,
    description:
      "Computer-controlled spinal traction that reduces disc pressure safely.",
    features: [
      "Pain-free & non-invasive",
      "Improves disc hydration",
      "Supports nerve recovery",
    ],
  },
  {
    name: "Dry Needling Therapy",
    icon: Sparkles,
    description:
      "Targets deep muscle trigger points to relieve chronic muscular pain.",
    features: [
      "Releases muscle knots",
      "Improves flexibility",
      "Enhances movement efficiency",
    ],
  },
  {
    name: "Osteopathic Manual Techniques",
    icon: ShieldCheck,
    description:
      "Gentle hands-on techniques restoring joint mobility and alignment.",
    features: [
      "Whole-body approach",
      "Precise & controlled",
      "Supports natural healing",
    ],
  },
];
