import type { StepByStepGuideBlock } from "@/lib/sanity";

interface StepGuideProps {
  value: StepByStepGuideBlock;
}

export function StepByStepGuide({ value }: StepGuideProps) {
  if (!value || !value.steps || value.steps.length === 0) return null;

  return (
    <div style={{ margin: "28px 0" }}>
      {value.sectionTitle && (
        <p className="mono muted" style={{ marginBottom: 16 }}>
          {value.sectionTitle}
        </p>
      )}
      <ol className="stepper">
        {value.steps.map((step, index) => (
          <li key={step._key || index}>
            <strong style={{ display: "block", font: "700 19px/1.3 var(--font-head)", color: "#0A0A0A" }}>
              {step.title}
            </strong>
            <span style={{ display: "block", marginTop: 4 }}>{step.description}</span>
            {step.proTip && (
              <span className="callout" style={{ display: "block", margin: "12px 0 0", fontSize: 16 }}>
                <strong>Tip:</strong> {step.proTip}
              </span>
            )}
          </li>
        ))}
      </ol>
    </div>
  );
}
