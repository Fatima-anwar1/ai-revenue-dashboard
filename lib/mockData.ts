export type StatItem = {
  label: string;
  value: string;
  change: string;
  positive: boolean;
};

export type ProblemItem = {
  title: string;
  severity: "High" | "Medium" | "Low";
  description: string;
  estimatedLoss: string;
  trend: string;
};

export type RecommendationItem = {
  title: string;
  description: string;
  cta: string;
};

export type DashboardData = {
  stats: StatItem[];
  problems: ProblemItem[];
  recommendation: RecommendationItem;
};

const dashboardData: DashboardData = {
  stats: [
    {
      label: "Revenue",
      value: "£24,500",
      change: "+12.4% vs last month",
      positive: true,
    },
    {
      label: "Orders",
      value: "500",
      change: "+8.1% vs last week",
      positive: true,
    },
    {
      label: "Customers",
      value: "380",
      change: "+5.2% vs last week",
      positive: true,
    },
    {
      label: "Conversion",
      value: "2.8%",
      change: "-0.4% from target",
      positive: false,
    },
  ],
  problems: [
    {
      title: "Checkout abandonment ↑ 28%",
      severity: "High",
      description: "A spike in basket drop-off is reducing completed purchases at the payment step.",
      estimatedLoss: "£3,200",
      trend: "Revenue leak",
    },
    {
      title: "Product X conversion ↓ 17%",
      severity: "Medium",
      description: "A decline in product page engagement is hurting expected sales for a high-intent SKU.",
      estimatedLoss: "£1,850",
      trend: "Demand drop",
    },
    {
      title: "Refunds ↑ 8%",
      severity: "Medium",
      description: "A higher refund rate may be linked to fulfilment delays and unclear expectations.",
      estimatedLoss: "£920",
      trend: "Retention risk",
    },
  ],
  recommendation: {
    title: "AI recommendation",
    description: "Review checkout friction and refund messaging to recover lost revenue before the next campaign launch.",
    cta: "Investigate",
  },
};

export default dashboardData;
