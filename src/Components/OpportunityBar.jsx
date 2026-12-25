import {
  FaChartLine,
  FaBuilding,
  FaHandshake,
  FaLightbulb,
  FaCircleCheck,
} from "react-icons/fa6";
import "./OpportunityBar.css";

const OPPORTUNITIES = [
  {
    icon: FaChartLine,
    text: "Business Growth",
  },
  {
    icon: FaBuilding,
    text: "Startup Opportunities",
  },
  {
    icon: FaHandshake,
    text: "Meaningful Connections",
  },
  {
    icon: FaLightbulb,
    text: "Ideas Into Opportunities",
  },
  {
    icon: FaCircleCheck,
    text: "Explore New Possibilities",
  },
];

function OpportunityBar() {
  const groups = [0, 1].map((groupIndex) =>
    OPPORTUNITIES.map((item, index) => ({
      ...item,
      id: `${groupIndex}-${index}`,
    }))
  );

  return (
    <section
      className="tw-opportunity-bar"
      aria-label="Key opportunities"
    >
      <div className="tw-opportunity-track">
        {groups.map((group, groupIndex) => (
          <div
            className="tw-opportunity-group"
            key={groupIndex}
            aria-hidden={groupIndex === 1 ? "true" : undefined}
          >
            {group.map((item) => {
              const Icon = item.icon;

              return (
                <div className="tw-opportunity-item" key={item.id}>
                  <span className="tw-opportunity-pill">
                    <span className="tw-opportunity-icon">
                      <Icon />
                    </span>

                    <span className="tw-opportunity-text">
                      {item.text}
                    </span>
                  </span>

                  <span className="tw-opportunity-separator" aria-hidden="true">
                    ✦
                  </span>
                </div>
              );
            })}
          </div>
        ))}
      </div>
    </section>
  );
}

export default OpportunityBar;