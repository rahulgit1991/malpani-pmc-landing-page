import "./HowWeAddValue.css";


function HowWeAddValue() {
  return (
    <section className="project-at-glance-section project-location-section how-we-add-value-section">
      <div className="container-fluid section-padding">

        {/* Title Row */}
        <div className="row projects-row">
          <div className="col-12 col-md-7 mob-responsive">
            <div className="banner-text1">
              <h3 className="banner-title">HOW WE</h3>
              <p className="banner-subtitle">add value</p>
            </div>
          </div>
        </div>

        {/* Accordion Row */}
        <div className="row project-accordion-row">
          <div className="col-12 project-accordion-list">
            <div className="accordion location-accordion" id="accordionExample">

              {/* Item 1 */}
              <div className="accordion-item border-bottom">
                <h2 className="accordion-header" id="heading1">
                  <button
                    className="accordion-button accordion-title collapsed"
                    type="button"
                    data-bs-toggle="collapse"
                    data-bs-target="#collapse1"
                    aria-expanded="false"
                    aria-controls="collapse1"
                  >
                    Structured &amp; Transparent Project Management
                  </button>
                </h2>
                <div
                  id="collapse1"
                  className="accordion-collapse collapse"
                  aria-labelledby="heading1"
                  data-bs-parent="#accordionExample"
                >
                  <div className="accordion-body">
                    <p className="custom-location-text">
                      We begin with a deep understanding of your vision, followed by clearly defining project goals,
                      budgets, and timelines. Each project is driven by a meticulously crafted execution roadmap,
                      with clearly defined milestones and accountability.
                    </p>
                  </div>
                </div>
              </div>

              {/* Item 2 */}
              <div className="accordion-item border-bottom">
                <h2 className="accordion-header" id="heading2">
                  <button
                    className="accordion-button accordion-title collapsed"
                    type="button"
                    data-bs-toggle="collapse"
                    data-bs-target="#collapse2"
                    aria-expanded="false"
                    aria-controls="collapse2"
                  >
                    Optimized Costs Through Bulk Procurement
                  </button>
                </h2>
                <div
                  id="collapse2"
                  className="accordion-collapse collapse"
                  aria-labelledby="heading2"
                  data-bs-parent="#accordionExample"
                >
                  <div className="accordion-body">
                    <p className="custom-location-text">
                      Our experience in bulk purchasing and centralized procurement, supported by long-standing vendor
                      relationships, enables significant cost optimization, better pricing negotiations, assured supply
                      continuity, and consistent quality across projects.
                    </p>
                  </div>
                </div>
              </div>

              {/* Item 3 */}
              <div className="accordion-item border-bottom">
                <h2 className="accordion-header" id="heading3">
                  <button
                    className="accordion-button accordion-title collapsed"
                    type="button"
                    data-bs-toggle="collapse"
                    data-bs-target="#collapse3"
                    aria-expanded="false"
                    aria-controls="collapse3"
                  >
                    Developer-Led Execution Insight
                  </button>
                </h2>
                <div
                  id="collapse3"
                  className="accordion-collapse collapse"
                  aria-labelledby="heading3"
                  data-bs-parent="#accordionExample"
                >
                  <div className="accordion-body">
                    <p className="custom-location-text">
                      Having executed projects as developers ourselves, we know where costs escalate, where timelines slip,
                      and where quality often gets compromised. This allows us to proactively focus on high-impact decision
                      points, eliminate inefficiencies, and safeguard client interests.
                    </p>
                  </div>
                </div>
              </div>

              {/* Item 4 */}
              <div className="accordion-item border-bottom">
                <h2 className="accordion-header" id="heading4">
                  <button
                    className="accordion-button accordion-title collapsed"
                    type="button"
                    data-bs-toggle="collapse"
                    data-bs-target="#collapse4"
                    aria-expanded="false"
                    aria-controls="collapse4"
                  >
                    Robust Quality &amp; Safety Processes
                  </button>
                </h2>
                <div
                  id="collapse4"
                  className="accordion-collapse collapse"
                  aria-labelledby="heading4"
                  data-bs-parent="#accordionExample"
                >
                  <div className="accordion-body">
                    <p className="custom-location-text">
                      • Clearly defined SOPs (Standard Operating Procedures) guide every stage of execution.
                      <br />
                      • Our Quality &amp; Safety frameworks—recognized and appreciated by Bureau Veritas—are embedded
                      into daily site operations, ensuring consistent, superior performance beyond industry benchmarks.
                    </p>
                  </div>
                </div>
              </div>

              {/* Item 5 */}
              <div className="accordion-item border-bottom">
                <h2 className="accordion-header" id="heading5">
                  <button
                    className="accordion-button accordion-title collapsed"
                    type="button"
                    data-bs-toggle="collapse"
                    data-bs-target="#collapse5"
                    aria-expanded="false"
                    aria-controls="collapse5"
                  >
                    Cost &amp; Time Optimization
                  </button>
                </h2>
                <div
                  id="collapse5"
                  className="accordion-collapse collapse"
                  aria-labelledby="heading5"
                  data-bs-parent="#accordionExample"
                >
                  <div className="accordion-body">
                    <p className="custom-location-text">
                      Through proactive planning, risk anticipation, value engineering, and continuous coordination
                      among all stakeholders, we minimize delays, prevent cost overruns, and protect client investments.
                    </p>
                  </div>
                </div>
              </div>

              {/* Item 6 */}
              <div className="accordion-item border-bottom">
                <h2 className="accordion-header" id="heading6">
                  <button
                    className="accordion-button accordion-title collapsed"
                    type="button"
                    data-bs-toggle="collapse"
                    data-bs-target="#collapse6"
                    aria-expanded="false"
                    aria-controls="collapse6"
                  >
                    Single Point Accountability
                  </button>
                </h2>
                <div
                  id="collapse6"
                  className="accordion-collapse collapse"
                  aria-labelledby="heading6"
                  data-bs-parent="#accordionExample"
                >
                  <div className="accordion-body">
                    <p className="custom-location-text">
                      Our project managers function as a central command authority, aligning architects, consultants,
                      contractors, vendors, and statutory authorities to ensure smooth, disciplined, and predictable execution.
                    </p>
                  </div>
                </div>
              </div>

            </div>
          </div>
        </div>

      </div>
    </section>
  );
}

export default HowWeAddValue;
