import {
  FaBuilding,
  FaHandshake,
  FaChartLine,
  FaCoins,
  FaLightbulb,
} from "react-icons/fa6";
import "./Statusbar.css";

const SERVICES = [
  {
    name: "Business Funding",
    icon: FaBuilding,
  },
  {
    name: "Investor Connections",
    icon: FaHandshake,
  },
  {
    name: "Business Growth",
    icon: FaChartLine,
  },
  {
    name: "Funding Opportunities",
    icon: FaCoins,
  },
  {
    name: "Startup Opportunities",
    icon: FaLightbulb,
  },
];

function Statusbar() {
  const groups = [];

  for (let i = 0; i < 2; i++) {
    const items = [];

    for (let j = 0; j < SERVICES.length; j++) {
      items.push({
        ...SERVICES[j],
        id: `${i}-${j}`,
      });
    }

    groups.push(items);
  }

  return (
    <section className="tw-statusbar" aria-label="Core services strip">
      <div className="tw-statusbar-track">
        {groups.map((group, groupIndex) => (
          <div
            className="tw-statusbar-group"
            key={groupIndex}
            aria-hidden={groupIndex === 1 ? "true" : undefined}
          >
            {group.map((service) => {
              const Icon = service.icon;

              return (
                <div className="tw-statusbar-item" key={service.id}>
                  <div className="tw-statusbar-card">
                    <span className="tw-statusbar-icon">
                      <Icon />
                    </span>

                    <span className="tw-statusbar-text">
                      {service.name}
                    </span>

                    <span className="tw-statusbar-dot" aria-hidden="true" />
                  </div>
                </div>
              );
            })}
          </div>
        ))}
      </div>
    </section>
  );
}

export default Statusbar;