import {
  Body,
  Container,
  Head,
  Heading,
  Html,
  Preview,
  Section,
  Text,
} from "@react-email/components";

/* Preview Data */
const PREVIEW_DATA = {
  monthlyReport: {
    userName: "John Doe",
    type: "monthly-report",
    data: {
      month: "December",
      stats: {
        totalIncome: 5000,
        totalExpenses: 3500,
        byCategory: {
          housing: 1500,
          groceries: 600,
          transportation: 400,
          entertainment: 300,
          utilities: 700,
        },
      },
      insights: [
        "Your housing expenses are 43% of your total spending.",
        "Great job controlling entertainment costs!",
        "Try saving at least 20% of your income.",
      ],
    },
  },
  budgetAlert: {
    userName: "John Doe",
    type: "budget-alert",
    data: {
      percentageUsed: 85,
      budgetAmount: 4000,
      totalExpenses: 3400,
    },
  },
};

/* MAIN COMPONENT */
export default function EmailTemplate(props = {}) {
  const preview =
    props.type === "budget-alert"
      ? PREVIEW_DATA.budgetAlert
      : PREVIEW_DATA.monthlyReport;

  const userName = props.userName ?? preview.userName;
  const type = props.type ?? preview.type;
  const data = props.data ?? preview.data;

  /* MONTHLY REPORT */
  if (type === "monthly-report") {
    return (
      <Html>
        <Head />
        <Preview>Your Monthly Financial Report</Preview>
        <Body style={styles.body}>
          <Container style={styles.container}>
            <Heading style={styles.title}>Monthly Financial Report</Heading>

            <Text style={styles.text}>Hello {userName},</Text>
            <Text style={styles.text}>
              Here’s your financial summary for {data?.month}.
            </Text>

            <Section style={styles.statsContainer}>
              <Text>Total Income: ${data?.stats?.totalIncome ?? 0}</Text>
              <Text>Total Expenses: ${data?.stats?.totalExpenses ?? 0}</Text>
              <Text>
                Net: $
                {(data?.stats?.totalIncome ?? 0) -
                  (data?.stats?.totalExpenses ?? 0)}
              </Text>
            </Section>

            {data?.stats?.byCategory && (
              <Section style={styles.section}>
                <Heading style={styles.heading}>
                  Expenses by Category
                </Heading>
                {Object.entries(data.stats.byCategory).map(
                  ([category, amount]) => (
                    <Text key={category}>
                      {category}: ${amount}
                    </Text>
                  )
                )}
              </Section>
            )}

            {data?.insights && (
              <Section style={styles.section}>
                <Heading style={styles.heading}>Welth Insights</Heading>
                {data.insights.map((insight, i) => (
                  <Text key={i}>• {insight}</Text>
                ))}
              </Section>
            )}
          </Container>
        </Body>
      </Html>
    );
  }

  /* BUDGET ALERT */
  if (type === "budget-alert") {
    return (
      <Html>
        <Head />
        <Preview>Budget Alert</Preview>
        <Body style={styles.body}>
          <Container style={styles.container}>
            <Heading style={styles.title}>Budget Alert</Heading>
            <Text>Hello {userName},</Text>
            <Text>
              You’ve used {(data?.percentageUsed ?? 0).toFixed(1)}% of your
              budget.
            </Text>

            <Section style={styles.statsContainer}>
              <Text>Budget: ${data?.budgetAmount ?? 0}</Text>
              <Text>Spent: ${data?.totalExpenses ?? 0}</Text>
              <Text>
                Remaining: $
                {(data?.budgetAmount ?? 0) -
                  (data?.totalExpenses ?? 0)}
              </Text>
            </Section>
          </Container>
        </Body>
      </Html>
    );
  }

  return null;
}

/* STYLES */
const styles = {
  body: {
    backgroundColor: "#f6f9fc",
    fontFamily: "-apple-system, sans-serif",
  },
  container: {
    backgroundColor: "#ffffff",
    padding: "20px",
    borderRadius: "6px",
  },
  title: {
    fontSize: "28px",
    fontWeight: "bold",
    marginBottom: "20px",
  },
  heading: {
    fontSize: "18px",
    marginBottom: "10px",
  },
  text: {
    fontSize: "14px",
    marginBottom: "10px",
  },
  section: {
    marginTop: "20px",
  },
  statsContainer: {
    marginTop: "20px",
  },
};
